import type Anthropic from "@anthropic-ai/sdk";
import type { AgentContext, RestaurantAgent, UsageRecord } from "../../eval-kit/src/contract";
import { fromMessagesApiUsage } from "../../eval-kit/src/helpers/usage-helpers";
import { defaultClient, type MessagesClient } from "../../src/shared/anthropic-client";
import { apologyFor, classifyApiError } from "../../src/shared/api-errors";
import { agentEffort, agentModel } from "../../src/shared/config";
import { textOf } from "../../src/shared/message-text";
import { createStepLogger, shorten } from "../../src/shared/step-logger";
import { buildV3SystemPrompt } from "./prompt";
import { runTool, TOOLS } from "./tools";

export interface V3Options {
  client?: MessagesClient;
  model?: string;
  /** Max model calls per customer turn. Protects against tool-call loops. */
  maxIterations?: number;
}

/**
 * v3: hand-written agent loop over the Messages API.
 *
 *   loop:
 *     call the model with the tools
 *     stop_reason == tool_use  -> run every tool_use block, send ALL results in ONE user message
 *     anything else            -> the text is the reply, the turn ends
 *   until maxIterations
 */
export function createV3Agent(ctx: AgentContext, options: V3Options = {}): RestaurantAgent {
  const client = options.client ?? defaultClient();
  const model = options.model ?? agentModel();
  const maxIterations = options.maxIterations ?? 8;
  const info = ctx.backend.getRestaurantInfo();
  const system = buildV3SystemPrompt(info);
  const messages: Anthropic.MessageParam[] = [];
  const logger = createStepLogger("v3", ctx.conversationId);
  let turn = 0;

  return {
    async respond(customerMessage) {
      turn += 1;
      const usage: UsageRecord[] = [];
      messages.push({ role: "user", content: customerMessage });
      logger.log({ turn, step: "customer", text: customerMessage });

      try {
        for (let iteration = 1; iteration <= maxIterations; iteration++) {
          const response = await client.messages.create({
            model,
            max_tokens: 8000,
            system,
            tools: TOOLS,
            messages,
            output_config: { effort: agentEffort("medium") },
          });
          usage.push(fromMessagesApiUsage(model, response.usage));
          logger.log({ turn, iteration, step: "model", stop: response.stop_reason, usage: response.usage });

          if (response.stop_reason !== "tool_use") {
            const text = textOf(response.content).trim();
            const replaced =
              response.stop_reason === "refusal"
                ? "Dạ xin lỗi, em không hỗ trợ được yêu cầu này. Anh/chị cần gì về món ăn hay đặt món thì em giúp nhé."
                : // max_tokens can cut a reply off (or leave none): never send half a sentence.
                  response.stop_reason === "max_tokens" || !text
                  ? "Dạ em xin lỗi, anh/chị nhắn lại giúp em yêu cầu vừa rồi được không ạ?"
                  : undefined;
            // A replaced reply is stored as the text actually sent: the raw content may be
            // empty or end in a cut-off tool_use without a result, which the API rejects.
            messages.push({ role: "assistant", content: replaced ?? response.content });
            const reply = replaced ?? text;
            logger.log({ turn, step: "reply", text: reply });
            return { reply, usage };
          }

          messages.push({ role: "assistant", content: response.content });
          const lastIteration = iteration === maxIterations;

          const results: Anthropic.ToolResultBlockParam[] = [];
          for (const block of response.content) {
            if (block.type !== "tool_use") continue;
            // On the last iteration nothing runs: the model would never see the result, and an
            // order could be placed while the customer is told we are still checking.
            const outcome = lastIteration
              ? { content: JSON.stringify({ errors: [{ code: "STEP_LIMIT", message: "Đã hết số bước cho lượt này, công cụ chưa được chạy." }] }), isError: true }
              : runTool(ctx.backend, block.name, block.input as Record<string, unknown>);
            logger.log({ turn, iteration, step: "tool", tool: block.name, input: block.input, error: outcome.isError, result: shorten(outcome.content) });
            results.push({ type: "tool_result", tool_use_id: block.id, content: outcome.content, is_error: outcome.isError });
          }
          // All results of one assistant message go back together in a single user message.
          messages.push({ role: "user", content: results });
        }

        // Out of iterations: close the turn with a plain assistant message so history stays valid.
        const reply = "Dạ em cần kiểm tra thêm một chút, anh/chị nhắn lại yêu cầu giúp em nhé.";
        messages.push({ role: "assistant", content: reply });
        logger.log({ turn, step: "max_iterations", text: reply });
        return { reply, usage };
      } catch (error) {
        const failure = classifyApiError(error);
        logger.log({ turn, step: "api_error", kind: failure.kind, detail: failure.detail });
        if (!failure.transient) throw error;
        // No rollback: tools that already ran (an order placed) must stay in the history, or the
        // model would run them again. The failed call left the history ending with a user
        // message (the customer's or the tool results), so an assistant apology keeps it valid.
        const reply = apologyFor(failure, info.hotline);
        messages.push({ role: "assistant", content: reply });
        return { reply, usage };
      }
    },
  };
}
