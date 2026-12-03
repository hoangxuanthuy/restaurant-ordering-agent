/**
 * v0 - the course baseline, unchanged except for the model.
 *
 * Identical to eval-kit/examples/naive-messages-api-agent.ts (whole menu pasted into the
 * system prompt, no tools, no caching) but running on the project's agent model
 * (Claude Haiku 5.5) so every row of the evolution table uses the same model.
 */
import Anthropic from "@anthropic-ai/sdk";
import type { CreateAgent, UsageRecord } from "../eval-kit/src/contract";
import { fromMessagesApiUsage } from "../eval-kit/src/helpers/usage-helpers";
import { agentModel } from "../src/shared/config";

const MODEL = agentModel();
const client = new Anthropic();

export const createAgent: CreateAgent = ({ backend, now }) => {
  const info = backend.getRestaurantInfo();
  const menu = backend.getMenu();
  const system = `Bạn là nhân viên nhắn tin của nhà hàng ${info.name}. Giờ hiện tại: ${now}.
Thông tin nhà hàng: ${JSON.stringify(info)}
Thực đơn: ${JSON.stringify(menu)}`;
  const messages: Anthropic.MessageParam[] = [];

  return {
    async respond(customerMessage) {
      messages.push({ role: "user", content: customerMessage });
      const response = await client.messages.create({
        model: MODEL,
        max_tokens: 4000,
        system,
        messages,
        output_config: { effort: "low" },
      });
      const reply = response.content
        .filter((b): b is Anthropic.TextBlock => b.type === "text")
        .map((b) => b.text)
        .join("\n");
      messages.push({ role: "assistant", content: response.content });
      const usage: UsageRecord[] = [fromMessagesApiUsage(MODEL, response.usage)];
      return { reply, usage };
    },
  };
};
