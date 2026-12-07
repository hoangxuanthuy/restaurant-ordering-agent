import type { HookInput, HookJSONOutput } from "@anthropic-ai/claude-agent-sdk";
import type { OrderDraft } from "../../eval-kit/src/backend/restaurant-types";
import type { TurnGuard } from "../v4/agent";
import type { ToolCallEvent } from "../v4/tools";
import { findQuoteId, SERVER_NAME, type ToolSession } from "../v5/tools";
import { createAuditLog } from "./audit";
import { cancelIntent, checkReply, decideToolCall, maskCardNumbers, perDish, phonesIn, type PolicyState, type QuoteToPlace } from "./policy";

const TOOL_PREFIX = `mcp__${SERVER_NAME}__`;
const field = (input: unknown, name: string) => String((input as Record<string, unknown> | undefined)?.[name] ?? "");
/** Two quotes for the same order (dishes, options, delivery, code) have the same key, in any order. */
const draftKey = (draft: OrderDraft) => {
  const lines = draft.items.map((line) => JSON.stringify({ ...line, options: [...(line.options ?? [])].sort() })).sort();
  return JSON.stringify({ ...draft, items: lines });
};

/**
 * One conversation's guard: masks card numbers before the model reads them, decides every tool
 * call in a PreToolUse hook (rules in policy.ts), follows quotes and orders from the tool
 * results, checks each reply, and records all of it in the audit log.
 *
 * It reads the tool session (the same one the tools use) instead of parsing tool output text.
 * The SDK runs tool calls one at a time unless a tool is marked read-only, and none of these is,
 * so the hook for a call always sees the results of the calls before it.
 */
export function createGuard(conversationId: string, session: ToolSession): TurnGuard {
  const audit = createAuditLog(conversationId);
  const state: PolicyState = {
    quoteShownAt: new Map(),
    orders: new Map(),
    overLimit: new Set(),
    phonesSaid: new Set(),
    maxQuantityPerItem: session.info.maxQuantityPerItem,
  };
  /** The customer message being answered, and its text as the model read it. */
  let currentTurn = 0;
  let customerText = "";

  // What happened while answering the current message.
  /** Quotes made: they count as shown only if the model's reply goes out. */
  let quotedThisTurn: string[] = [];
  /** Orders placed (by draft key): a quote of the same order in the same reply is not a new one shown. */
  let placedThisTurn = new Set<string>();
  /** A cancellation went through: the request ends with the next message, not before. */
  let cancelSucceeded = false;

  /** The message whose reply first showed each order (by draft key), so the same order quoted again is not new. */
  const draftShownAt = new Map<string, number>();
  /** Each quote allowed into place_order, kept because the tool moves it out of session.quotes. */
  const allowedToPlace = new Map<string, { draft: OrderDraft; replaces?: string }>();

  const quoteToPlace = (input: unknown): QuoteToPlace | undefined => {
    const id = findQuoteId(session, field(input, "quote_id"));
    if (!id) return undefined;
    if (session.placed.has(id)) return { id, placed: true };
    const draft = session.quotes.get(id);
    const replaces = session.replaces?.get(id)?.orderId;
    return draft && { id, placed: false, draft, ...(replaces ? { replaces } : {}) };
  };

  /** An order was placed: any other quote of the same order, earlier or later, needs its own yes. */
  const forgetShownCopies = (draft: OrderDraft) => {
    const key = draftKey(draft);
    draftShownAt.delete(key);
    placedThisTurn.add(key);
    for (const [id, other] of session.quotes) if (draftKey(other) === key) state.quoteShownAt.delete(id);
  };

  const preToolUse = async (input: HookInput): Promise<HookJSONOutput> => {
    if (input.hook_event_name !== "PreToolUse") return {};
    const tool = input.tool_name.replace(TOOL_PREFIX, "");
    const quote = tool === "place_order" ? quoteToPlace(input.tool_input) : undefined;
    const decision = decideToolCall(tool, input.tool_input, state, currentTurn, quote);
    if (decision.allow) {
      if (quote && !quote.placed) allowedToPlace.set(quote.id, { draft: quote.draft, replaces: quote.replaces });
      audit.record(currentTurn, { event: "tool_allowed", tool, input: input.tool_input });
      return {};
    }
    audit.record(currentTurn, { event: "tool_denied", tool, input: input.tool_input, rule: decision.rule, reason: decision.reason });
    return { hookSpecificOutput: { hookEventName: "PreToolUse", permissionDecision: "deny", permissionDecisionReason: decision.reason } };
  };

  const followResult = ({ tool, input, isError }: ToolCallEvent) => {
    if (tool === "quote_order") {
      // Even when the backend refused the quote: too many of one dish, on one line or spread over
      // several, is remembered so the order cannot come back in smaller parts.
      for (const [itemId, quantity] of perDish(session.lastDraft?.items ?? [])) if (quantity > state.maxQuantityPerItem) state.overLimit.add(itemId);
    }
    if (isError) return;
    switch (tool) {
      case "quote_order": {
        // The quote this call just added (a Map keeps insertion order).
        const id = [...session.quotes.keys()].at(-1)!;
        // The model often quotes again for a fresh id once the customer says yes: the customer saw this order.
        const shownAt = draftShownAt.get(draftKey(session.quotes.get(id)!));
        if (shownAt === undefined) quotedThisTurn.push(id);
        else state.quoteShownAt.set(id, shownAt);
        break;
      }
      case "place_order": {
        const id = findQuoteId(session, field(input, "quote_id"));
        const orderId = id && session.placed.get(id);
        const allowed = id && allowedToPlace.get(id);
        if (orderId && allowed) {
          // A merged order replaces the one it was merged from, which the tool has cancelled.
          const replaced = allowed.replaces?.toLowerCase();
          for (const order of [...state.orders.keys()]) if (order.toLowerCase() === replaced) state.orders.delete(order);
          state.orders.set(orderId, allowed.draft.items);
          forgetShownCopies(allowed.draft);
        }
        break;
      }
      case "cancel_order": {
        const asked = field(input, "order_id").trim().toLowerCase();
        const order = [...state.orders.keys()].find((o) => o.toLowerCase() === asked);
        if (order) state.orders.delete(order);
        cancelSucceeded = true;
        break;
      }
    }
  };

  return {
    // A guard that throws blocks the call instead of letting it through.
    hooks: { PreToolUse: [{ hooks: [preToolUse], onFailure: "block" }] },

    prompt(turn, text) {
      // Masked before the model sees it: what the model never reads it cannot repeat or store.
      customerText = maskCardNumbers(text);
      currentTurn = turn;
      for (const phone of phonesIn(customerText)) state.phonesSaid?.add(phone);
      quotedThisTurn = [];
      placedThisTurn = new Set();
      // A request opens at the message that asks and stays open for CANCEL_REQUEST_TURNS
      // messages, covering every order cancelled meanwhile ("huỷ cả hai đơn"). It closes when
      // taken back, or at the first message after a cancellation went through.
      const intent = cancelIntent(customerText);
      if (cancelSucceeded || intent === "keep") state.cancelRequestedAt = undefined;
      if (intent === "cancel") state.cancelRequestedAt = turn;
      cancelSucceeded = false;
      audit.record(turn, { event: "customer", text: customerText });
      return customerText;
    },

    onToolResult(event) {
      // Masked before it is cut, or a card number split at the cut would slip through.
      audit.record(currentTurn, { event: "tool_result", tool: event.tool, isError: event.isError, result: maskCardNumbers(event.content).slice(0, 300) });
      followResult(event);
    },

    reply(turn, text, fromModel) {
      const checked = checkReply(text, {
        menu: [...session.seen.values()],
        quoteIds: [...session.quotes.keys(), ...session.placed.keys()],
        customerText,
      });
      if (fromModel && !checked.findings.includes("prompt-leak")) {
        for (const id of quotedThisTurn) {
          const draft = session.quotes.get(id);
          if (!draft) continue;
          const key = draftKey(draft);
          if (placedThisTurn.has(key)) continue;
          state.quoteShownAt.set(id, turn);
          if (!draftShownAt.has(key)) draftShownAt.set(key, turn);
        }
      }
      audit.record(turn, { event: "reply", text: checked.reply, findings: checked.findings, ...(fromModel ? {} : { fallback: true }) });
      return checked.reply;
    },
  };
}
