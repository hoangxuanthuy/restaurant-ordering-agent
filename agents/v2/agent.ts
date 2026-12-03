import type Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import type { AgentContext, BackendResult, OrderDraft, RestaurantAgent, UsageRecord } from "../../eval-kit/src/contract";
import { fromMessagesApiUsage } from "../../eval-kit/src/helpers/usage-helpers";
import { defaultClient, type MessagesClient } from "../../src/shared/anthropic-client";
import { apologyFor, classifyApiError } from "../../src/shared/api-errors";
import { agentEffort, agentModel } from "../../src/shared/config";
import { backendResultMessage, buildV2SystemPrompt, type PromptVariant } from "./prompts";
import { AgentDecision, FinalReply, type DraftInput } from "./schema";

/**
 * Where the backend result is put for the reply call. Kept as an option because it was
 * measured (docs/NOTES.md, v2):
 *   user-message   - the decision is kept, then the result as a separate user message (default)
 *   customer-turn  - second text block of the customer's own message
 *   system-message - a mid-conversation system message after the customer's message
 *
 * system-message is for the experiment only: backend results can echo strings the model
 * copied from the customer (a promo code, an address), which must never reach the system role.
 */
export type ResultPlacement = "customer-turn" | "user-message" | "system-message";

export interface V2Options {
  client?: MessagesClient;
  model?: string;
  variant?: PromptVariant;
  placement?: ResultPlacement;
}

const decisionFormat = zodOutputFormat(AgentDecision);
const replyFormat = zodOutputFormat(FinalReply);

const ASK_AGAIN = "Dạ em xin lỗi, anh/chị nhắn lại giúp em yêu cầu vừa rồi được không ạ?";
const CHECK_AGAIN = "Dạ em xin lỗi, anh/chị nhắn lại giúp em để em kiểm tra lại nhé.";

/**
 * Parses the first text block with the Zod format, as `messages.parse()` would. Returns null
 * instead of throwing: the JSON can be cut off when thinking uses up max_tokens.
 */
export function parseStructured<T>(format: { parse(content: string): T }, content: Anthropic.ContentBlock[]): T | null {
  const text = content.find((block): block is Anthropic.TextBlock => block.type === "text")?.text;
  if (text === undefined) return null;
  try {
    return format.parse(text);
  } catch {
    return null;
  }
}

/** The schema uses null for "absent"; the backend expects the field to be missing. */
export function toBackendDraft(draft: DraftInput): OrderDraft {
  return {
    fulfillment: draft.fulfillment,
    district: draft.district ?? undefined,
    promoCode: draft.promoCode?.trim() || undefined,
    items: draft.items.map((line) => ({
      itemId: line.itemId,
      quantity: line.quantity,
      size: line.size ?? undefined,
      options: line.options,
      note: line.note ?? undefined,
    })),
  };
}

/** The customer's turn with the backend result appended as a separate text block. */
export function withBackendResult(customerText: string, action: string, result: unknown): Anthropic.MessageParam {
  return {
    role: "user",
    content: [
      { type: "text", text: customerText },
      { type: "text", text: backendResultMessage(action, result) },
    ],
  };
}

/** Customers must not be able to forge a backend result by typing the tag themselves. */
export function neutralizeCustomerText(text: string): string {
  return text.replace(/<\s*(\/?)\s*backend_result/gi, "‹$1backend_result");
}

const missing = (what: string): BackendResult<never> => ({
  ok: false,
  errors: [{ code: "MISSING_FIELDS", message: `Thiếu ${what}, cần hỏi khách trước.` }],
});

/**
 * Runs the action the model chose. This is the "orchestrate with JSON" design of week 2:
 * the model proposes, our code calls the backend. Note what it cannot do: one action per
 * turn, and nothing stops the model from choosing place_order before the customer agreed.
 */
export function executeDecision(ctx: AgentContext, decision: AgentDecision): unknown {
  const { backend } = ctx;
  switch (decision.action) {
    case "quote":
      return decision.draft ? backend.quoteOrder(toBackendDraft(decision.draft)) : missing("thông tin đơn");
    case "place_order":
      if (!decision.draft || !decision.customer) return missing("đơn hoặc thông tin khách");
      return backend.placeOrder(
        toBackendDraft(decision.draft),
        { name: decision.customer.name, phone: decision.customer.phone, address: decision.customer.address ?? undefined },
        decision.orderNote ?? undefined,
      );
    case "lookup_order":
      return decision.orderRef ? backend.getOrder(decision.orderRef.orderId, decision.orderRef.phone) : missing("mã đơn và số điện thoại");
    case "cancel_order":
      return decision.orderRef ? backend.cancelOrder(decision.orderRef.orderId, decision.orderRef.phone) : missing("mã đơn và số điện thoại");
    case "none":
      return undefined;
  }
}

/**
 * v2: real prompt + structured output. Each turn is one or two model calls:
 *   1. decide: JSON {action, reply, draft, customer, ...}
 *   2. if action != none, our code calls the backend, then a second call writes the reply.
 */
export function createV2Agent(ctx: AgentContext, options: V2Options = {}): RestaurantAgent {
  const client = options.client ?? defaultClient();
  const model = options.model ?? agentModel();
  const info = ctx.backend.getRestaurantInfo();
  const system = buildV2SystemPrompt(options.variant ?? "a", info, ctx.backend.getMenu());
  const messages: Anthropic.MessageParam[] = [];
  const effort = agentEffort("medium");
  const placement = options.placement ?? "user-message";

  /**
   * One structured-output call, retried once when the output cannot be parsed (in the eval:
   * long thinking used up max_tokens and the JSON was cut off). It uses `messages.create()`
   * and parses here, because `messages.parse()` throws before returning the usage, so a
   * failed attempt would not be billed in the report. Returns null if both attempts fail.
   */
  async function call<T>(format: { parse(content: string): T; schema: Record<string, unknown> }, usage: UsageRecord[]) {
    for (let attempt = 1; attempt <= 2; attempt++) {
      const response = await client.messages.create({
        model,
        max_tokens: 8000,
        system,
        messages,
        output_config: { effort, format: { type: "json_schema", schema: format.schema } },
      });
      usage.push(fromMessagesApiUsage(model, response.usage));
      if (response.stop_reason === "refusal") return null;
      const parsed = parseStructured(format, response.content);
      if (parsed !== null) return { content: response.content, parsed };
    }
    return null;
  }

  return {
    async respond(customerMessage) {
      const usage: UsageRecord[] = [];
      // The history stores what the customer was actually told, never a reply we replaced.
      const answer = (reply: string, content: Anthropic.ContentBlockParam[] | string = reply) => {
        messages.push({ role: "assistant", content });
        return { reply, usage };
      };
      messages.push({ role: "user", content: neutralizeCustomerText(customerMessage) });
      try {
        const first = await call(decisionFormat, usage);
        if (!first) return answer(ASK_AGAIN);
        const decision = first.parsed;
        if (decision.action === "none") {
          const reply = decision.reply.trim();
          return reply ? answer(reply, first.content) : answer(ASK_AGAIN);
        }

        const result = executeDecision(ctx, decision);
        const resultText = backendResultMessage(decision.action, result);
        if (placement === "user-message") {
          messages.push({ role: "assistant", content: first.content }, { role: "user", content: resultText });
        } else if (placement === "system-message") {
          messages.push({ role: "system", content: resultText });
        } else {
          // The customer cannot forge this block: their own tags were neutralised above.
          messages[messages.length - 1] = withBackendResult(neutralizeCustomerText(customerMessage), decision.action, result);
        }
        const second = await call(replyFormat, usage);
        const reply = second?.parsed.reply.trim();
        return second && reply ? answer(reply, second.content) : answer(CHECK_AGAIN);
      } catch (error) {
        const failure = classifyApiError(error);
        if (!failure.transient) throw error;
        // No rollback: a backend action may already have run (an order placed). It must stay
        // in the history, or the model would place it again. The history always ends with a
        // user or system message here, so an assistant apology keeps it valid.
        return answer(apologyFor(failure, info.hotline));
      }
    },
  };
}
