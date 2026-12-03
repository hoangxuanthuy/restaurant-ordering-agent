import type Anthropic from "@anthropic-ai/sdk";
import type { AgentContext, RestaurantAgent, UsageRecord } from "../../eval-kit/src/contract";
import { fromMessagesApiUsage } from "../../eval-kit/src/helpers/usage-helpers";
import { defaultClient, type MessagesClient } from "../../src/shared/anthropic-client";
import { apologyFor, classifyApiError } from "../../src/shared/api-errors";
import { agentEffort, agentModel } from "../../src/shared/config";
import { textOf } from "../../src/shared/message-text";
import { buildV1SystemPrompt } from "./system-prompt";

export interface V1Options {
  client?: MessagesClient;
  model?: string;
}

/**
 * v1: Messages API, no tools. The whole conversation is resent on every turn, which is why
 * input tokens grow turn after turn (see docs/NOTES.md, "v1").
 */
export function createV1Agent(ctx: AgentContext, options: V1Options = {}): RestaurantAgent {
  const client = options.client ?? defaultClient();
  const model = options.model ?? agentModel();
  const info = ctx.backend.getRestaurantInfo();
  const system = buildV1SystemPrompt(info, ctx.backend.getMenu());
  const messages: Anthropic.MessageParam[] = [];

  return {
    async respond(customerMessage) {
      messages.push({ role: "user", content: customerMessage });
      const usage: UsageRecord[] = [];
      let response: Anthropic.Message;
      try {
        response = await client.messages.create({
          model,
          max_tokens: 8000,
          system,
          messages,
          output_config: { effort: agentEffort("medium") },
        });
      } catch (error) {
        const failure = classifyApiError(error);
        if (!failure.transient) throw error;
        // Keep user/assistant alternation intact so the next turn is still a valid request.
        const reply = apologyFor(failure, info.hotline);
        messages.push({ role: "assistant", content: reply });
        return { reply, usage };
      }
      usage.push(fromMessagesApiUsage(model, response.usage));

      // Thinking blocks are kept in history unchanged, as the API requires.
      messages.push({ role: "assistant", content: response.content });
      const reply =
        response.stop_reason === "refusal"
          ? `Dạ xin lỗi, em không hỗ trợ được yêu cầu này. Anh/chị cần gì về món ăn hay đặt món thì em giúp nhé.`
          : textOf(response.content);
      return { reply, usage };
    },
  };
}
