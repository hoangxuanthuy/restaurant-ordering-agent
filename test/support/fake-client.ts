import type Anthropic from "@anthropic-ai/sdk";
import type { MessagesClient } from "../../src/shared/anthropic-client";

type Step = Anthropic.Message | Error | ((params: Anthropic.MessageCreateParamsNonStreaming) => Anthropic.Message);

/**
 * A scripted stand-in for the SDK client. Each `create()` call consumes the next step:
 * a canned message, an error to throw, or a function of the request. Requests are
 * deep-copied so tests can inspect exactly what was sent at that moment.
 */
export class FakeClient implements MessagesClient {
  readonly requests: Anthropic.MessageCreateParamsNonStreaming[] = [];
  readonly #steps: Step[];

  constructor(steps: Step[]) {
    this.#steps = [...steps];
  }

  messages = {
    create: async (params: Anthropic.MessageCreateParamsNonStreaming): Promise<Anthropic.Message> => {
      // JSON round-trip: snapshots the request exactly as it would go over the wire.
      this.requests.push(JSON.parse(JSON.stringify(params)));
      const step = this.#steps.shift();
      if (step === undefined) throw new Error("FakeClient: no scripted response left");
      if (step instanceof Error) throw step;
      return typeof step === "function" ? step(params) : step;
    },
  };

  get remaining(): number {
    return this.#steps.length;
  }
}

let counter = 0;

export function message(
  content: Anthropic.ContentBlock[],
  options: { stop_reason?: Anthropic.StopReason; input_tokens?: number; output_tokens?: number; cache_read?: number; cache_write?: number } = {},
): Anthropic.Message {
  return {
    id: `msg_fake_${++counter}`,
    type: "message",
    role: "assistant",
    model: "claude-haiku-5-5",
    content,
    stop_reason: options.stop_reason ?? "end_turn",
    stop_sequence: null,
    usage: {
      input_tokens: options.input_tokens ?? 100,
      output_tokens: options.output_tokens ?? 20,
      cache_read_input_tokens: options.cache_read ?? 0,
      cache_creation_input_tokens: options.cache_write ?? 0,
    },
  } as unknown as Anthropic.Message;
}

export function text(value: string): Anthropic.TextBlock {
  return { type: "text", text: value, citations: null } as Anthropic.TextBlock;
}

export function thinking(): Anthropic.ContentBlock {
  return { type: "thinking", thinking: "", signature: "sig" } as unknown as Anthropic.ContentBlock;
}

export function toolUse(name: string, input: unknown, id = `toolu_${++counter}`): Anthropic.ToolUseBlock {
  return { type: "tool_use", id, name, input } as Anthropic.ToolUseBlock;
}

/** A structured-output response whose text block is the given JSON. */
export function json(value: unknown, options: Parameters<typeof message>[1] = {}): Anthropic.Message {
  return message([text(JSON.stringify(value))], options);
}
