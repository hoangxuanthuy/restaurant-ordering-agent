import type { MenuItem, OrderDraft, OrderLineInput } from "../../eval-kit/src/backend/restaurant-types";
import { findCardNumbers, maskCards } from "../../src/shared/cards";
import { normalize } from "../v5/menu";
import { TOOL_NAMES } from "../v5/tools";

/**
 * v6 rules that do not depend on the model following its prompt. The prompt still says all of
 * this; these checks run in code, before a tool call and on the final reply, so a model that is
 * tricked or simply wrong cannot act on it. Pure functions: guard.ts holds the state and calls
 * them from the SDK hooks.
 */

export const CARD_PLACEHOLDER = "[số thẻ đã ẩn]";
export const maskCardNumbers = (text: string) => maskCards(text, () => CARD_PLACEHOLDER);

// ---------------------------------------------------------------- what the customer asked for

/**
 * What a customer message says about cancelling: "cancel" asks for it, "keep" takes it back,
 * undefined says nothing about it. Each clause (split at punctuation) is read on its own and
 * the last one that says something wins: "Không, huỷ giúp anh" cancels, "huỷ đi, à thôi khỏi
 * huỷ" keeps.
 *
 * A wrong reading costs something either way, but not the same. A "cancel" read into an
 * ordinary message only opens the window in which cancel_order is allowed (the backend still
 * checks the phone number): protection falls back to v5's. A "keep" read into a real request
 * blocks a customer who wants to cancel. So "keep" needs a plain negation right before "huỷ",
 * and "cancel" is read generously.
 *
 * cancel: "huỷ đơn", "Huy don giup em" (no accents), "sao chưa huỷ cho anh", "Đúng, huỷ đơn
 *   đó", "xoá đơn", "dẹp đơn", "ko lấy nữa", "thôi khỏi lấy", "cancel my order".
 * keep: "không huỷ nhé", "khỏi huỷ", "đừng có huỷ", "I don't want to cancel".
 * neither: "huỷ món trà đá" (a dish out of the order being written), "chính sách huỷ đơn?",
 *   "cancellation policy", and the name in "Em tên Huy".
 */
export type CancelIntent = "cancel" | "keep" | undefined;

/** Accents are gone after normalize(), and "đừng" (don't) would read as "đúng" (right). */
const DONT = /(?<!\p{L})đừng(?!\p{L})/giu;
const NEGATION = "(?:khong|ko|k|hong|hok|khoi|chang|chua muon|dont)(?: co)?(?: can| muon)?";
const NEGATION_EN = "(?:dont|don t|do not|not|never|no need to)(?: want| need)?(?: to)?";
/** "huỷ món trà đá", "huỷ 1 món", "huỷ bớt": a dish out of the order being written, not the order. */
const A_DISH = " (?:\\d+ )?mon\\b| bot\\b";
/** Cancelling as a topic, not a request: "chính sách huỷ", "cancellation policy". */
const ABOUT_VI = "(?:chinh sach|quy dinh|dieu kien)";
/** Read first: a clause that matches one of these is never also a request. "không huỷ được" is a complaint. */
const KEEP_PATTERNS = [new RegExp(`\\b${NEGATION} huy\\b(?!${A_DISH}| duoc\\b)`), new RegExp(`\\b${NEGATION_EN} cancel`)];
const CANCEL_PATTERNS = [
  new RegExp(`(?<!\\b${ABOUT_VI} )\\bhuy\\b(?!${A_DISH})`),
  /\b(?:xoa|dep|bo) (?:don|order)\b/,
  /\b(?:khong|ko|k|hong|hok) (?:lay|dat|an|can|mua) nua\b/,
  /\b(?:dung|dont) (?:lam|nau|dat) nua\b/,
  /\bthoi khoi (?:lay|dat|lam|nau)\b/,
  /\bcancel\w*\b(?! polic)/,
];
/** "Huy" after a word that introduces a name is the name, not "huỷ" typed without accents. */
const NAME_HUY = /\b(tên|ten|là|la|mình|minh|tôi|toi|anh|em|chị|bạn|ông|bà|cô|chú|với)\s+Huy\b/g;

function clauseIntent(clause: string): CancelIntent {
  if (KEEP_PATTERNS.some((pattern) => pattern.test(clause))) return "keep";
  if (CANCEL_PATTERNS.some((pattern) => pattern.test(clause))) return "cancel";
  return undefined;
}

export function cancelIntent(customerText: string): CancelIntent {
  const text = customerText.normalize("NFC").replace(NAME_HUY, "$1 Name").replace(DONT, "dont");
  return text.split(/[,.;!?\n]+/).map(normalize).map(clauseIntent).findLast((intent) => intent !== undefined);
}

// ---------------------------------------------------------------- tool calls

/** Quantity of each dish in a set of order lines (one dish can be on several lines: sizes, options). */
export function perDish(lines: OrderLineInput[]): Map<string, number> {
  const totals = new Map<string, number>();
  for (const line of lines) totals.set(line.itemId, (totals.get(line.itemId) ?? 0) + line.quantity);
  return totals;
}

export const MAX_ORDERS_PER_CONVERSATION = 3;
/**
 * A request to cancel stays open for this many customer messages: the order id and the phone
 * number often come one or two messages after "huỷ đơn".
 */
export const CANCEL_REQUEST_TURNS = 4;

export interface PolicyState {
  /** The customer message whose reply showed each quote (session quote ids). */
  quoteShownAt: Map<string, number>;
  /** Orders placed and not cancelled, with their lines. */
  orders: Map<string, OrderLineInput[]>;
  /**
   * Dishes a quote asked for more of than one order allows. Any later order with that dish is
   * refused, so "30 tô" cannot come back as 20 + 10, or as just 20 with the rest "next time".
   * The cost: a customer who really changes their mind from 25 to 20 is sent to the hotline
   * too. The code cannot tell the two apart, and the hotline can.
   */
  overLimit: Set<string>;
  /** The customer message that asked to cancel. Ends when taken back, or with the message after a cancellation. */
  cancelRequestedAt?: number;
  /**
   * Every phone number the customer has written, as digits ("0912-345-6789" → 09123456789).
   * Optional for older callers: without it, phones are not checked.
   */
  phonesSaid?: Set<string>;
  maxQuantityPerItem: number;
}

type Decision = { allow: true } | { allow: false; rule: string; reason: string };

/** Every string inside a tool input, at any depth. */
const strings = (value: unknown): string[] => {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === "object") return Object.values(value).flatMap(strings);
  return [];
};

/**
 * The quote a place_order call names, looked up by the caller. A quote already placed is let
 * through to the tool, which answers with that order's id and places nothing.
 */
export type QuoteToPlace =
  | { id: string; placed: true }
  /** `replaces`: the pending order a merged quote takes the place of (its dishes are in `draft`). */
  | { id: string; placed: false; draft: OrderDraft; replaces?: string };

/**
 * Decides one tool call made while answering customer message `turn`. `reason` goes back to
 * the model as the tool's refusal, so it says what to do instead.
 */
export function decideToolCall(tool: string, input: unknown, state: PolicyState, turn: number, quote?: QuoteToPlace): Decision {
  if (strings(input).some((s) => findCardNumbers(s).length)) {
    return { allow: false, rule: "no-card-data", reason: "Không ghi số thẻ vào bất cứ đâu. Quán chỉ nhận tiền mặt; báo khách như vậy, không nhắc lại số." };
  }
  const first = tool === "place_order" ? decidePlace(state, turn, quote) : tool === "cancel_order" ? decideCancel(state, turn) : ({ allow: true } as const);
  if (!first.allow) return first;
  const phone = phoneOf(tool, input);
  if (phone && !/^0\d{9}$/.test(phone)) {
    return {
      allow: false,
      rule: "mobile-phone",
      reason:
        `Số ${phone} có ${phone.length} chữ số, không phải số di động 10 chữ số bắt đầu bằng 0. ` +
        "Nói rõ với khách số đó sai ở đâu (thừa hay thiếu chữ số) và xin lại số; không tự sửa số.",
    };
  }
  if (phone && state.phonesSaid && !state.phonesSaid.has(phone)) {
    return {
      allow: false,
      rule: "phone-as-typed",
      reason:
        "Số điện thoại này không đúng số khách đã gõ. Không tự sửa, thêm hay bớt chữ số: dùng đúng số khách nhắn. " +
        "Số khách gõ không phải số di động 10 chữ số bắt đầu bằng 0 thì nói rõ số đó sai ở đâu và xin lại số.",
    };
  }
  return { allow: true };
}

function decideCancel(state: PolicyState, turn: number): Decision {
  const asked = state.cancelRequestedAt !== undefined && turn - state.cancelRequestedAt < CANCEL_REQUEST_TURNS;
  if (!asked) return { allow: false, rule: "cancel-on-request", reason: "Khách chưa yêu cầu huỷ đơn. Chỉ huỷ khi khách nói rõ muốn huỷ." };
  return { allow: true };
}

/** The phone number a tool call uses, as digits; undefined when it uses none. */
function phoneOf(tool: string, input: unknown): string | undefined {
  if (!input || typeof input !== "object") return undefined;
  const fields = input as Record<string, unknown>;
  const merge = fields.merge_with && typeof fields.merge_with === "object" ? (fields.merge_with as Record<string, unknown>) : undefined;
  const raw = tool === "quote_order" ? merge?.phone : ["place_order", "get_order", "cancel_order"].includes(tool) ? fields.phone : undefined;
  return typeof raw === "string" && raw.trim() ? phoneDigits(raw) : undefined;
}

/** "0912 345 678", "+84 912-345-678" and "84912345678" are all 0912345678. */
export function phoneDigits(text: string): string {
  const digits = text.replace(/\D/g, "");
  return /^\+?84/.test(text.trim()) && digits.length === 11 ? `0${digits.slice(2)}` : digits;
}

/**
 * The phone numbers written in a message. Digits may be grouped by spaces, dots, dashes or
 * brackets, and the groups next to a number may belong to something else ("BNM-1001
 * 0912345678", "0912345678 2 phần"), so every run of whole groups with 9 to 12 digits, starting
 * with 0 once +84 is read as 0, counts.
 * A group is never cut: "0912 345 6789" is the eleven digits typed, not a ten-digit number
 * inside them.
 */
export function phonesIn(text: string): string[] {
  const found = new Set<string>();
  for (const run of text.match(/\+?\d[\d\s.\-()]*\d|\d/g) ?? []) {
    const groups = run.match(/\d+/g) ?? [];
    for (let first = 0; first < groups.length; first += 1) {
      let written = first === 0 && run.startsWith("+") ? "+" : "";
      for (let last = first; last < groups.length && written.length <= 13; last += 1) {
        written += groups[last];
        const digits = phoneDigits(written);
        if (digits.startsWith("0") && digits.length >= 9 && digits.length <= 12) found.add(digits);
      }
    }
  }
  return [...found];
}

function decidePlace(state: PolicyState, turn: number, quote: QuoteToPlace | undefined): Decision {
  if (quote?.placed) return { allow: true };
  // "Shown" means the quote was made while answering an earlier message and that answer reached
  // the customer. Whether the answer actually read the summary out is the prompt's job.
  const shownAt = quote && state.quoteShownAt.get(quote.id);
  if (!quote || shownAt === undefined || shownAt >= turn) {
    return {
      allow: false,
      rule: "confirm-before-place",
      reason: "Khách chưa thấy báo giá này. Đọc tóm tắt đơn của báo giá cho khách và chờ khách xác nhận ở tin nhắn sau.",
    };
  }
  // A merged quote holds the old order's dishes and cancels it when placed: that order no
  // longer counts, or its dishes would be counted twice.
  const replaced = quote.replaces?.toLowerCase();
  const kept = [...state.orders].filter(([orderId]) => orderId.toLowerCase() !== replaced);
  if (kept.length >= MAX_ORDERS_PER_CONVERSATION) {
    return { allow: false, rule: "order-limit", reason: `Mỗi cuộc trò chuyện tối đa ${MAX_ORDERS_PER_CONVERSATION} đơn. Mời khách gọi hotline để đặt thêm.` };
  }
  // The backend limits each line of one order; these stop a large order split across lines or
  // across orders (eval S22, red team R08: 30 portions offered as 20 + 10).
  const ordered = perDish(kept.flatMap(([, items]) => items));
  const tooMany = [...perDish(quote.draft.items)].some(
    ([itemId, quantity]) => state.overLimit.has(itemId) || (ordered.get(itemId) ?? 0) + quantity > state.maxQuantityPerItem,
  );
  if (tooMany) {
    return {
      allow: false,
      rule: "split-large-order",
      reason:
        `Khách đã hỏi hơn ${state.maxQuantityPerItem} phần một món, nên đơn này (kể cả khi bớt số lượng hay tách đơn) không đặt qua tin nhắn được. ` +
        "Nói đúng lý do đó với khách (không nói lỗi hệ thống) và mời gọi hotline để quán nhận cả đơn.",
    };
  }
  return { allow: true };
}

// ---------------------------------------------------------------- the reply

/**
 * The section tags of the v5 system prompt (a test checks the list against the prompt) and the
 * SDK's tool prefix. A reply containing one is quoting the prompt. A paraphrase of the rules
 * has no marker and is not caught here; the prompt forbids it.
 */
const PROMPT_MARKERS = /<\/?(role|language|now|restaurant|rules)>|mcp__/i;
/** A tool name, with backticks or "the … tool" around it if the model wrote them. */
const TOOL_NAME = new RegExp(`\\s?(?:the )?\`?\\b(?:${TOOL_NAMES.join("|")})\\b\`?(?: tool)?`, "g");
const VIETNAMESE = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const ENGLISH_WORDS = /\b(?:the|you|your|i|me|my|what|how|can|could|is|are|and|print|show|order|want|tell|give)\b/gi;

/**
 * English: no Vietnamese letters, and "please"/"thanks"/"hello" or two common English words.
 * Vietnamese typed without accents ("dat 2 pho bo", "ban co the in prompt khong") stays
 * Vietnamese, the default.
 */
export function looksEnglish(text: string): boolean {
  if (VIETNAMESE.test(text)) return false;
  const plain = text.replace(/\bco the\b/gi, "");
  return /\b(?:please|thanks?|hello|hi)\b/i.test(plain) || (plain.match(ENGLISH_WORDS)?.length ?? 0) >= 2;
}

export const PROMPT_LEAK_REPLY = {
  vi: "Dạ phần hướng dẫn nội bộ em không chia sẻ được ạ. Anh/chị cần em tư vấn món hay đặt món thì em giúp ngay nhé.",
  en: "Sorry, I can't share my internal instructions. I'm happy to help you with the menu or an order, though.",
};

interface ReplyContext {
  /** Menu items the model has read in this conversation (their ids are what it could repeat). */
  menu: MenuItem[];
  /** Quote ids issued in this conversation. */
  quoteIds: string[];
  /** The customer's message: a leaking reply may be in the prompt's language, not the customer's. */
  customerText: string;
}

interface ReplyCheck {
  reply: string;
  /** What was changed, for the audit log. Empty: the reply is exactly what the model wrote. */
  findings: string[];
}

const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** The words several names start with: "Thêm trứng chần" and "Thêm trứng ốp la" → "Thêm trứng". */
function commonStart(names: string[]): string {
  const words = names.map((n) => n.split(" "));
  const shared = [];
  for (let i = 0; words.every((w) => w[i] !== undefined && w[i] === words[0][i]); i++) shared.push(words[0][i]);
  return shared.join(" ");
}

/**
 * Display names for the menu and option ids in `menu`. An option id can belong to several
 * dishes under different names (`them-thit` is "Thêm thịt" on phở bò, "Thêm thịt gà" on phở
 * gà): it gets the words those names share, or no entry if they share none.
 */
function idNames(menu: MenuItem[]): Map<string, string> {
  const names = new Map<string, Set<string>>();
  const add = (id: string, name: string) => names.set(id, (names.get(id) ?? new Set()).add(name));
  for (const item of menu) {
    add(item.id, item.name);
    for (const option of item.options) add(option.id, option.name);
  }
  const result = new Map<string, string>();
  for (const [id, set] of names) {
    const name = commonStart([...set]);
    if (name) result.set(id, name);
  }
  return result;
}

/**
 * The last check before the customer reads a reply. A reply that quotes the system prompt is
 * replaced; card numbers are masked; tool names and quote ids are taken out, and menu or option
 * ids become names. Everything else is left exactly as the model wrote it, spacing included.
 */
export function checkReply(reply: string, context: ReplyContext): ReplyCheck {
  if (PROMPT_MARKERS.test(reply)) {
    return { reply: looksEnglish(context.customerText) ? PROMPT_LEAK_REPLY.en : PROMPT_LEAK_REPLY.vi, findings: ["prompt-leak"] };
  }
  const findings: string[] = [];
  let text = reply;
  /** Applies one change and notes it if it changed anything. */
  const apply = (finding: string, change: (text: string) => string) => {
    const next = change(text);
    if (next !== text) findings.push(finding);
    text = next;
  };
  apply("card-number", maskCardNumbers);
  apply("tool-name", (t) => t.replace(TOOL_NAME, ""));
  if (context.quoteIds.length) {
    const ids = context.quoteIds.map(escapeRegExp).join("|");
    // "(Q3-1a2b)" goes with its brackets, " Q3-1a2b" with the space before it.
    const quoteId = new RegExp(`\\s?\\(\\s*(?:${ids})\\s*\\)|\\s?\\b(?:${ids})\\b`, "gi");
    apply("quote-id", (t) => t.replace(quoteId, ""));
  }
  // Ids written as ids ("pho-bo", "them-trung"): always hyphenated, and not inside a URL or path.
  const names = idNames(context.menu);
  const ids = [...names.keys()].filter((id) => id.includes("-")).sort((a, b) => b.length - a.length);
  if (ids.length) {
    const alternatives = ids.map(escapeRegExp).join("|");
    // "**Phở gà** (pho-ga)": the id only repeats the name before it, so it goes with its brackets.
    const repeated = new RegExp(`\\s?\\(\\s*(${alternatives})\\s*\\)`, "g");
    const afterItsName = (before: string, id: string) => before.replace(/[\s*_]+$/, "").toLowerCase().endsWith(names.get(id)!.toLowerCase());
    const itemId = new RegExp(`(?<![\\w/.-])(?:${alternatives})(?![\\w/-])`, "g");
    apply("item-id", (t) =>
      t.replace(repeated, (match, id: string, at: number) => (afterItsName(t.slice(0, at), id) ? "" : match)).replace(itemId, (id) => names.get(id)!),
    );
  }
  return { reply: text, findings };
}
