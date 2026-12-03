import { mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  query,
  type HookCallbackMatcher,
  type HookEvent,
  type McpSdkServerConfigWithInstance,
  type ModelUsage,
  type Options,
  type SDKAssistantMessageError,
  type SDKMessage,
} from "@anthropic-ai/claude-agent-sdk";
import type { AgentContext, RestaurantAgent, UsageRecord } from "../../eval-kit/src/contract";
import { AgentSdkUsageTracker } from "../../eval-kit/src/helpers/usage-helpers";
import { agentEffort, agentModel, type Effort } from "../../src/shared/config";
import { createStepLogger, shorten } from "../../src/shared/step-logger";
import { buildV3SystemPrompt } from "../v3/prompt";
import { ALLOWED_TOOLS, createRestaurantServer, SERVER_NAME, type ToolCallEvent } from "./tools";

export type QueryFn = typeof query;

export interface V4Options {
  /** Injected in unit tests; the real `query` otherwise. */
  query?: QueryFn;
  model?: string;
  /** Max model calls per customer turn (the SDK's `maxTurns`). */
  maxTurns?: number;
  /** Swaps the prompt and tools while keeping this harness (v5 uses it); v4's by default. */
  harness?: Harness;
}

export interface Harness {
  /** Step logs go to logs/<name>/. */
  name: string;
  /** A string, or blocks split by SYSTEM_PROMPT_DYNAMIC_BOUNDARY into a cacheable part and the rest (v7). */
  systemPrompt(ctx: AgentContext): string | string[];
  server(ctx: AgentContext, onCall: (event: ToolCallEvent) => void): McpSdkServerConfigWithInstance;
  serverName: string;
  allowedTools: string[];
  /** For the apology when the SDK fails. Defaults to a backend read (v4's behaviour). */
  hotline?(ctx: AgentContext): string;
  /** Checks in code around the model, one per conversation (v6 has one: agents/v6/guard.ts). */
  guard?(ctx: AgentContext): TurnGuard;
  /** How much the model thinks; "medium" unless set. AGENT_EFFORT overrides it. */
  effort?: Effort;
}

/** Where a guard sits in the loop. Each method sees what the customer or the model would. */
export interface TurnGuard {
  /** SDK hooks, e.g. PreToolUse to allow or refuse each tool call. */
  hooks: Partial<Record<HookEvent, HookCallbackMatcher[]>>;
  /** The customer's message; returns what the model reads. */
  prompt(turn: number, customerText: string): string;
  /** Every tool call's result, as the step log sees it. */
  onToolResult(event: ToolCallEvent): void;
  /**
   * The reply; returns what the customer reads. `fromModel` is false for this loop's own
   * fallback messages ("please send that again"), which show nothing the model prepared.
   */
  reply(turn: number, text: string, fromModel: boolean): string;
}

const V4_HARNESS: Harness = {
  name: "v4",
  systemPrompt: (ctx) => buildV3SystemPrompt(ctx.backend.getRestaurantInfo()),
  server: (ctx, onCall) => createRestaurantServer(ctx.backend, onCall),
  serverName: SERVER_NAME,
  allowedTools: ALLOWED_TOOLS,
};

const ASK_AGAIN = "Dạ em xin lỗi, anh/chị nhắn lại giúp em yêu cầu vừa rồi được không ạ?";
const TOO_MANY_STEPS = "Dạ em cần kiểm tra thêm một chút, anh/chị nhắn lại yêu cầu giúp em nhé.";
const DECLINE = "Dạ xin lỗi, em không hỗ trợ được yêu cầu này. Anh/chị cần gì về món ăn hay đặt món thì em giúp nhé.";
const unavailable = (hotline: string) =>
  `Dạ hệ thống của quán đang bận, anh/chị nhắn lại sau ít phút hoặc gọi hotline ${hotline} giúp em nhé.`;

/** Errors that a retry will not fix: the setup is wrong, so the run must fail loudly. */
const FATAL_ERRORS = new Set<SDKAssistantMessageError>([
  "authentication_failed",
  "billing_error",
  "invalid_request",
  "model_not_found",
  "oauth_org_not_allowed",
  "account_on_hold",
  "verification_required",
  "cloud_credential_error",
]);

/**
 * `env` replaces the child's environment, so only what the agent needs is passed. Spreading
 * process.env would hand it whatever the parent shell holds: when the eval is started from a
 * Claude Code session, that includes the session's model, effort and messaging credentials.
 */
const ENV_ALLOWLIST = ["PATH", "HOME", "TMPDIR", "LANG", "ANTHROPIC_API_KEY", "ANTHROPIC_BASE_URL"];
export function agentEnv(configDir: string): Record<string, string> {
  const env: Record<string, string> = { CLAUDE_CONFIG_DIR: configDir, CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC: "1" };
  for (const name of ENV_ALLOWLIST) {
    const value = process.env[name];
    if (value) env[name] = value;
  }
  return env;
}

/** A crashed or failed-to-start query may report all-zero usage; it must not reset the tracker. */
const hasUsage = (modelUsage: Record<string, ModelUsage> | undefined) =>
  Object.values(modelUsage ?? {}).some((u) => u.inputTokens + u.outputTokens + u.cacheReadInputTokens + u.cacheCreationInputTokens > 0);

/**
 * The agent runs in an empty working directory with its own config directory, so it can
 * never read this repo, the developer's ~/.claude settings, hooks or CLAUDE.md, and its
 * session files never mix with the developer's own sessions.
 */
let sandbox: { cwd: string; configDir: string } | undefined;
function agentSandbox() {
  if (!sandbox) {
    const created = {
      cwd: mkdtempSync(join(tmpdir(), "bnm-agent-cwd-")),
      configDir: mkdtempSync(join(tmpdir(), "bnm-agent-config-")),
    };
    const cleanUp = () => {
      rmSync(created.cwd, { recursive: true, force: true });
      rmSync(created.configDir, { recursive: true, force: true });
    };
    process.once("exit", cleanUp);
    for (const signal of ["SIGINT", "SIGTERM"] as const) {
      process.once(signal, () => {
        // A program with its own handler (the web server) shuts down gracefully and exits
        // itself; "exit" then cleans up. Otherwise this handler is the only one: exit now.
        if (process.listenerCount(signal) > 0) return;
        cleanUp();
        process.exit(130);
      });
    }
    sandbox = created;
  }
  return sandbox;
}

/**
 * The SDK's files for one session: projects/<cwd>/<id>.jsonl and a folder of the same name.
 * Best effort: a file still held open is left for the sandbox's cleanup at exit.
 */
function removeSessionFiles(configDir: string, sessionId: string) {
  const projects = join(configDir, "projects");
  try {
    for (const folder of readdirSync(projects)) {
      rmSync(join(projects, folder, `${sessionId}.jsonl`), { force: true });
      rmSync(join(projects, folder, sessionId), { recursive: true, force: true });
    }
  } catch {
    // nothing to remove, or not removable now
  }
}

/**
 * v4: the v3 agent on the Claude Agent SDK. The SDK owns the loop (tool calls, results,
 * retries, history). One `query()` per customer turn; later turns `resume` the session.
 */
export function createV4Agent(ctx: AgentContext, options: V4Options = {}): RestaurantAgent {
  const run = options.query ?? query;
  const harness = options.harness ?? V4_HARNESS;
  const logger = createStepLogger(harness.name, ctx.conversationId);
  let turn = 0;
  const guard = harness.guard?.(ctx);
  const server = harness.server(ctx, (call) => {
    logger.log({ turn, step: "tool", tool: call.tool, input: call.input, error: call.isError, result: shorten(call.content) });
    guard?.onToolResult(call);
  });
  const usageTracker = new AgentSdkUsageTracker();
  const { cwd, configDir } = agentSandbox();
  const hotline = harness.hotline?.(ctx) ?? ctx.backend.getRestaurantInfo().hotline;
  let sessionId: string | undefined;
  /** The SDK's id from the first message of a run, known even when the turn never finishes. */
  let filesId: string | undefined;
  /** Aborted by close(): a turn the eval gave up on must not keep acting on the backend. */
  let current: AbortController | undefined;
  /** Settles when the turn in progress has stopped, so close() can clean up after it. */
  let settled: Promise<unknown> = Promise.resolve();

  const baseOptions: Options = {
    model: options.model ?? agentModel(),
    systemPrompt: harness.systemPrompt(ctx),
    tools: [], // no built-in tools (Bash, Read, WebFetch, ...): this agent only talks to the restaurant
    mcpServers: { [harness.serverName]: server },
    allowedTools: harness.allowedTools,
    permissionMode: "dontAsk", // anything not in allowedTools is denied, never prompted
    settingSources: [], // no settings files, no CLAUDE.md
    maxTurns: options.maxTurns ?? 8,
    thinking: { type: "adaptive" },
    effort: agentEffort(harness.effort ?? "medium"),
    // A fixed title skips the extra model call the SDK otherwise makes to name the session.
    title: ctx.conversationId,
    cwd,
    env: agentEnv(configDir),
    ...(guard ? { hooks: guard.hooks } : {}),
  };
  const finish = (text: string, fromModel: boolean) => (guard ? guard.reply(turn, text, fromModel) : text);

  async function runTurn(customerMessage: string) {
    turn += 1;
    logger.log({ turn, step: "customer", text: customerMessage });
    let fatal: string | undefined;
    const started = Date.now();
    /** Usage per API call as the model streams, for a turn that throws before its result. */
    const partial = new Map<string, UsageRecord>();
    const spent = <T extends object>(error: T) => Object.assign(error, { usage: [...partial.values()] });
    current = new AbortController();
    const options: Options = { ...baseOptions, resume: sessionId, abortController: current };
    const prompt = guard ? guard.prompt(turn, customerMessage) : customerMessage;

    try {
      for await (const message of run({ prompt, options }) as AsyncIterable<SDKMessage>) {
        if (message.type === "system" && message.subtype === "init") {
          filesId = message.session_id;
          // Time to spawn the Claude Code process and load the session: SDK overhead per turn.
          logger.log({ turn, step: "init", startupMs: Date.now() - started });
          continue;
        }
        if (message.type === "assistant") {
          // Streamed: one message per content block, several per API call (same message id).
          logger.log({ turn, step: "model", id: message.message.id, blocks: message.message.content.map((b) => b.type), error: message.error });
          const u = message.message.usage;
          if (u) {
            partial.set(message.message.id, {
              model: message.message.model,
              inputTokens: u.input_tokens ?? 0,
              outputTokens: u.output_tokens ?? 0,
              cacheCreationInputTokens: u.cache_creation_input_tokens ?? 0,
              cacheReadInputTokens: u.cache_read_input_tokens ?? 0,
            });
          }
          if (message.error && FATAL_ERRORS.has(message.error)) fatal = message.error;
          continue;
        }
        if (message.type !== "result") continue;

        sessionId = message.session_id;
        const usage: UsageRecord[] = hasUsage(message.modelUsage) ? usageTracker.delta(message.modelUsage) : [];
        logger.log({
          turn,
          step: "result",
          subtype: message.subtype,
          isError: message.is_error,
          stop: message.stop_reason,
          numTurns: message.num_turns,
          promptTokens: usage.reduce((sum, u) => sum + u.inputTokens + (u.cacheReadInputTokens ?? 0) + (u.cacheCreationInputTokens ?? 0), 0),
          outputTokens: usage.reduce((sum, u) => sum + u.outputTokens, 0),
          durationMs: message.duration_ms,
          wallMs: Date.now() - started,
          // Running totals for the whole (resumed) session, not this turn.
          sessionApiMs: message.duration_api_ms,
          sessionCostUsd: message.total_cost_usd,
        });
        // A refusal can come flagged invalid_request as well: the model declined, the setup is fine.
        const refused = fatal === "invalid_request" && message.stop_reason === "refusal";
        if (fatal && !refused) throw spent(new Error(`Claude Agent SDK: ${fatal}`));

        const text = message.subtype === "success" && !message.is_error ? message.result.trim() : "";
        const fallback =
          message.subtype === "error_max_turns"
            ? TOO_MANY_STEPS
            : message.stop_reason === "refusal"
              ? DECLINE
              : // A reply cut off by max_tokens is never sent half-finished.
                message.stop_reason === "max_tokens" || !text
                ? ASK_AGAIN
                : undefined;
        const reply = finish(fallback ?? text, fallback === undefined);
        logger.log({ turn, step: "reply", text: reply });
        return { reply, usage };
      }
    } catch (error) {
      if (fatal || current.signal.aborted || !sessionId) throw error instanceof Error ? spent(error) : error;
      // The process died mid-turn on a conversation that was working: apologise like v3 does
      // for a temporary API error. The next turn resumes from what the session saved.
      logger.log({ turn, step: "sdk_error", detail: error instanceof Error ? error.message : String(error) });
      return { reply: finish(unavailable(hotline), false), usage: [...partial.values()] };
    }
    throw spent(new Error("Claude Agent SDK: the query ended without a result message"));
  }

  return {
    respond(customerMessage) {
      const reply = runTurn(customerMessage);
      settled = reply.catch(() => undefined);
      return reply;
    },

    async close() {
      current?.abort();
      // The SDK keeps each session's transcript under the config directory. A long-running
      // service closes thousands of conversations, so each one takes its files with it, once
      // the aborted turn has stopped writing them.
      await Promise.race([settled, new Promise((resolve) => setTimeout(resolve, 5_000).unref())]);
      const id = sessionId ?? filesId;
      if (id) removeSessionFiles(configDir, id);
    },
  };
}
