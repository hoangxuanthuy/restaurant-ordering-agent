import type Anthropic from "@anthropic-ai/sdk";
import type { UsageRecord } from "../../eval-kit/src/contract";
import type { MessagesClient } from "../shared/anthropic-client";
import { agentModel } from "../shared/config";
import type { MenuItem } from "../../eval-kit/src/backend/restaurant-types";
import type { Ticket, TicketData } from "./ticket";

/**
 * A reply the customer can pick to start their next message. Picking it fills the message box
 * with `text` (it never sends): the customer reads it, finishes it and sends it themselves. The
 * caret lands at `caret`, where the customer types the rest, or at the end.
 */
export interface Suggestion {
  label: string;
  text: string;
  caret?: number;
}

/** One message each way: what the customer sent and what the restaurant answered. */
export interface Exchange {
  customer: string;
  reply: string;
}

export interface SuggestInput {
  /** Oldest first; the last one holds the reply to suggest answers to. */
  exchanges: Exchange[];
  ticket: Ticket;
  data: Partial<TicketData>;
}

export interface SuggestResult {
  suggestions: Suggestion[];
  /** Paid for even when nothing came of it. */
  usage: UsageRecord[];
}

const MAX = 3;
const MAX_CHARS = 55;
/** The exchanges the model reads: enough for "the same as before", short enough to stay cheap. */
const CONTEXT = 4;
const TIMEOUT_MS = 8_000;

const SYSTEM = `You write the quick replies shown under a restaurant chatbot's latest message: \
up to three short messages the customer is most likely to send next. The customer taps one, \
it fills their message box, they may edit it, and they send it.

The restaurant is "Bếp Nhà Mình", a Vietnamese kitchen taking delivery and pickup orders. \
You get the recent conversation, the order pad, and the menu (with what each dish contains).

How the replies read:
- In the customer's language: English replies when the customer writes English.
- In Vietnamese, refer to the customer with the pronoun they use for themselves (mình, anh, \
  chị, em, chú, cô), the same in every reply; "mình" when they have used none.
- Write only as the customer: never thank or address the customer by name or pronoun \
  ("Cảm ơn chú", "Thanks, Mike" are the restaurant speaking), never call the restaurant by the \
  customer's pronoun.
- At most 8 words, plain everyday words, no emoji. Dish names without the portion in brackets \
  ("Gỏi cuốn", not "Gỏi cuốn (2 cuốn)").

What they say:
- Each one answers what the restaurant's latest message asks, or is the obvious next step. \
  They are different actions, not one action three ways (not three sizes of one dish).
- When the restaurant asks the customer to confirm, the first reply confirms.
- While the customer is still deciding, one reply may be a way out worded for this moment \
  ("Để mình hỏi ý nhà đã", "Thôi, mình gọi hotline vậy"); not when they asked to hurry, are \
  giving or correcting details, or have said yes.
- When the restaurant asks for several details, the unfinished reply starts the one it asks \
  for first.
- Never ask for something the restaurant's latest message already says (a time, the hotline, \
  hours, a total), never repeat what the customer just wrote, never a reply that says nothing.
- After the restaurant says an order was placed or cancelled, it cannot be changed in chat: \
  never offer to add, swap, confirm, place or cancel it. Offer at most a thank-you and a \
  question the reply did not answer.
- After the customer says goodbye or thanks to end, declines, or says they will order \
  elsewhere or call the hotline: return an empty list.
- Never offer to cancel an order unless the customer spoke of cancelling.
- Never go against what the customer has said (a size, an extra, a way to receive the order): \
  "thêm trứng" means no reply without the egg.
- Only what the restaurant does: no booking a delivery time, no paying by card or transfer, \
  no order over the limit the restaurant just refused (it sent the customer to the hotline).
- A reply that confirms placing an order only when the restaurant read an order back and asked \
  to confirm it; never when it is still asking for a name, a phone or an address.
- Never a question about the customer's own wishes or diet ("Anh muốn đổi gì không?", "Mình \
  có ăn trứng không?"): that is the restaurant asking.

Facts you must not get wrong:
- Dishes: only names on the menu's "available" list. Never a sold-out dish. Never a dish that \
  contains something the customer is allergic to or avoids, even when it can be left out; for \
  a vegetarian, no dish with meat, fish or shrimp. Only options the menu lists for that dish.
- The current order: only the dishes on the order pad or in the restaurant's latest message.
- Never write a price, a total, a discount amount, or an order code the conversation has not \
  shown, and never claim what a dish adds up to ("thêm cơm cho đủ 100.000đ"): name the dish \
  and let the restaurant quote it.
- Never a phone number in a reply: the customer types their own.
- Personal details (name, address): copy them exactly when the customer already gave them in \
  this conversation. Never make one up, not even as an example: "Mình tên Minh, số \
  0912345678" is wrong when the customer never wrote it. Never make up a fact about the \
  customer either (an allergy, a preference). When the restaurant asks for details the \
  customer has not given, give one reply that starts the message for them, such as "Tên mình \
  là " or "Địa chỉ giao là ", and mark it unfinished, so the customer types the rest.

Return an empty list rather than a reply that does not fit.`;

const SCHEMA = {
  type: "object",
  properties: {
    replies: {
      type: "array",
      items: {
        type: "object",
        properties: {
          text: { type: "string" },
          unfinished: { type: "boolean" },
        },
        required: ["text", "unfinished"],
        additionalProperties: false,
      },
    },
  },
  required: ["replies"],
  additionalProperties: false,
} as const;

const money = (n: number) => `${n.toLocaleString("vi-VN")}đ`;

/** What the model is told about the menu: names and sizes, available or not. No prices. */
/** What the model is told about the menu: each dish, its sizes and options, what it is made
 *  of and contains. No prices: it is not to quote them. */
function menuText({ menu = [] }: Partial<TicketData>): string {
  const line = (dish: MenuItem) =>
    [
      `- ${dish.name}`,
      dish.sizes?.length ? `cỡ ${dish.sizes.map((s) => s.name.toLowerCase()).join(" / ")}` : "",
      dish.options.length ? `tuỳ chọn: ${dish.options.map((o) => o.name).join(", ")}` : "",
      dish.description,
      dish.allergens.length ? `có ${dish.allergens.map((a) => ALLERGENS[a] ?? a).join(", ")}` : "",
    ]
      .filter(Boolean)
      .join(" · ");
  const soldOut = menu.filter((d) => !d.available).map((d) => d.name);
  return [`Available:\n${menu.filter((d) => d.available).map(line).join("\n") || "-"}`, `Sold out today: ${soldOut.join("; ") || "-"}`].join("\n");
}

function padText({ draft, orders }: Ticket): string {
  const lines: string[] = [];
  if (draft) {
    const items = draft.lines.map((l) => `${l.quantity} × ${l.name}${l.size ? ` (${l.size})` : ""}`).join(", ");
    const how = draft.fulfillment === "pickup" ? "pickup" : `delivery${draft.district ? ` to ${draft.district}` : ""}`;
    lines.push(`Quote, not yet ordered: ${items}; ${how}; total ${money(draft.total)}${draft.promoCode ? `; code ${draft.promoCode}` : ""}`);
  }
  for (const order of orders.slice(0, 2)) lines.push(`Order ${order.id}: ${order.status}, ${order.fulfillment}`);
  return lines.join("\n") || "Empty";
}

export function suggestPrompt({ exchanges, ticket, data }: SuggestInput): string {
  const english = writesEnglish(exchanges);
  const self = customerPronoun(exchanges);
  const talk = exchanges
    .slice(-CONTEXT)
    .map(({ customer, reply }) => `<customer>\n${customer}\n</customer>\n<restaurant>\n${reply}\n</restaurant>`)
    .join("\n");
  return [
    `<conversation>\n${talk}\n</conversation>`,
    `<order_pad>\n${padText(ticket)}\n</order_pad>`,
    `<menu>\n${menuText(data)}\n</menu>`,
    english
      ? "The customer writes in English: write every reply in English, even where the restaurant answered in Vietnamese. Write the customer's likely next messages for the restaurant's last message."
      : `The customer calls themselves "${self}": write "${self}" for the customer in every reply. Write the customer's likely next messages for the restaurant's last message.`,
  ].join("\n\n");
}

/** The menu's allergen ids, and the words a customer uses for them. */
const ALLERGENS: Record<string, string> = {
  "dau-phong": "đậu phộng",
  tom: "tôm",
  ca: "cá / nước mắm",
  trung: "trứng",
  sua: "sữa",
  gluten: "gluten",
  "dau-nanh": "đậu nành",
};
/** A whole word: JavaScript's \b does not count "đ" or "á" as letters. */
const word = (pattern: string) => new RegExp(`(?<!\\p{L})(?:${pattern})(?!\\p{L})`, "iu");
const AVOID_WORDS: [RegExp, string][] = [
  [word("đậu phộng|lạc|peanuts?"), "dau-phong"],
  [word("tôm|hải sản|giáp xác|cua|shrimps?|shellfish|seafood"), "tom"],
  [word("cá|nước mắm|fish"), "ca"],
  [word("trứng|eggs?"), "trung"],
  [/sữa|lactose|dairy|milk/i, "sua"],
  [/gluten|lúa mì|wheat/i, "gluten"],
  [/đậu nành|soy/i, "dau-nanh"],
];
const AVOIDS = /dị ứng|không ăn được|kiêng|tránh|allerg|can't eat|cannot eat/i;
/** The customer says it of themselves; "quán có món chay không?" is a question. */
const VEGETARIAN = /(mình|tôi|chị|anh|em|cháu|con)( là người)? ăn chay|người ăn chay|không ăn (thịt|mặn)|i'?m (vegetarian|vegan)|\bvegan\b/i;
/** A reply that claims an allergy or a diet for the customer. */
const CLAIMS = /(mình|tôi|chị|anh|em|cháu|con|i'?m|i am|i) (bị |là người |không (bị )?)?(dị ứng|ăn chay|không ăn( được)?|kiêng|allergic|vegetarian|vegan|don'?t eat)/i;
/** Thanking or calling someone "anh / chị / chú…" ("Gộp đơn đi chị"): the restaurant's voice,
 *  or the customer calling the restaurant, which says "em", by a title it never used; unless the
 *  customer has written those very words. */
const VOICE =
  /(?:cảm ơn|chào) (?:anh|chị|chú|cô|bác|cháu)(?!\p{L})|(?<!\p{L})(?:anh|chị|chú|cô|bác) ơi|(?<!\p{L})(?:đi|nhé|nha|nhá|ạ|luôn) (?:anh|chị|chú|cô|bác)(?=[\s.!?]*$)/giu;
/** "chị xác nhận phở không có đậu phộng": a chip must not tell an allergic customer a dish is safe. */
const SAFE_CLAIM = /không (có|dính) (đậu phộng|lạc|tôm|trứng|sữa|cá|đậu nành|gluten)/i;
/** The customer has just said yes or given what was asked: no way out after that. */
const AGREED = /đặt (giúp|luôn|riêng)|đúng rồi|đồng ý|chốt|tạo đơn/i;
/** The pronoun the customer uses for themselves: "cho chú 1 tô", "tên anh là…", "chị bị dị ứng". */
const SELF =
  /(?:^|[.!?,]\s*|(?:cho|của|giúp|tên|số|để|bên(?! em)) )(anh|chị|chú|cô|em|tôi|cháu|mình)(?!\p{L})(?! ơi)|(?<!\p{L})(anh|chị|chú|cô|tôi|cháu|mình) (?=(?:lấy|muốn|đặt|gọi|ăn|ở|chọn|cần|tên)(?!\p{L}))/imu;

/** What the customer calls themselves, from what they wrote; "mình" when nothing says. */
export function customerPronoun(exchanges: Exchange[]): string {
  for (const { customer } of exchanges) {
    const match = customer.match(SELF);
    const found = (match?.[1] ?? match?.[2])?.toLowerCase();
    if (found) return found;
  }
  return "mình";
}
const MEAT = word("thịt|bò|gà|heo|sườn|tôm|cua|cá|giò|chả|xương");
/** The customer ends the conversation: thanks to close, goodbye, no, elsewhere, the hotline. */
const CLOSING = /cảm ơn|cám ơn|thank|bye|tạm biệt|quán khác|chỗ khác|gọi hotline|gọi điện|không đặt|thôi không|để (mình|anh|chị|em|tôi) (suy nghĩ|hỏi|xem)|lần sau|no thanks/i;
/** The reply says an order now exists (or was cancelled): it cannot be changed in chat. */
const DONE = /(đã|vừa) (được )?(tạo|huỷ|hủy|gộp)|đặt (đơn )?(xong|thành công)|(is|has been|was) (placed|cancelled|canceled)/i;
const ORDER_CODE = /BNM-\d+/;
const CHANGE = word("xác nhận|đồng ý|đặt (giúp|luôn|đơn|lại)|chốt|gộp|(?<!(hỏi|nghĩ) )thêm|đổi|sửa|huỷ|hủy|(địa chỉ|chỗ|số) khác|confirm|place|add|change|cancel|(another|other|different) address");
const WHEN = /bao lâu|mấy giờ|khi nào|lúc nào|bao giờ|dự kiến|thời gian (giao|nhận|lấy)|sẵn.{0,30}chưa|how long|when/i;
/** "huỷ" or "hủy" as a word: "chuyển khoản" holds the letters too. */
const CANCEL = /(?<!\p{L})h(?:uỷ|ủy|uy)(?!\p{L})|cancel/iu;
/** A looked-up order with its status ("BNM-1001 hiện đang chờ xác nhận"): placed, not changed in chat. */
const LOOKED_UP = /BNM-\d+[^.\n]{0,40}(đang|hiện) [^.\n]{0,20}(chờ xác nhận|chuẩn bị|giao)/i;
/** The restaurant's question in the customer's mouth: "Anh muốn đổi thêm gì không?". */
const THEIR_QUESTION = /^(?!.*(được không|có thể|,))(?:(?:dạ|vậy) )?(mình|anh|chị|em|tôi|chú|cô)( có)? (muốn|cần|có|ăn)[^?]* không\??$/iu;
/** Vietnamese letters with marks: an English customer gets English replies. */
const VIETNAMESE = /[ăâđêôơưàáạảãèéẹẻẽìíịỉĩòóọỏõùúụủũỳýỵỷỹ]/i;
const ENGLISH = /\b(i|i'm|my|me|can|could|please|yes|the|order|want|would|like|what|how|is|do|you)\b/gi;
/** Vietnamese typed without marks ("ko can them gi nua"). */
const BARE_VIETNAMESE = /\b(ko|dc|đc|minh|nha|giup|cho|mon|roi|nhe|em|anh|chi|sdt|giao|voi|vs|lay|them|khong|duoc|bao nhieu)\b/gi;

/** The customer writes English: no Vietnamese marks, not two bare Vietnamese words, and two
 *  different English words. One short word is not enough either way ("a" is both). */
export function writesEnglish(exchanges: Exchange[]): boolean {
  // The last message decides when it can; a short one ("ok", "0912345678") takes the one before.
  const last = exchanges.at(-1)?.customer ?? "";
  return languageOf(last) ?? languageOf(exchanges.slice(-2).map((e) => e.customer).join("\n")) ?? false;
}

/** True for English, false for Vietnamese, undefined when the text does not say. */
function languageOf(said: string): boolean | undefined {
  const distinct = (pattern: RegExp) => new Set((said.match(pattern) ?? []).map((w) => w.toLowerCase())).size;
  if (VIETNAMESE.test(said) || distinct(BARE_VIETNAMESE) >= 2) return false;
  return distinct(ENGLISH) >= 2 ? true : undefined;
}

/** The restaurant still wants something from the customer. */
const ASKS = /\?|cho em xin|xác nhận|(anh|chị|bạn|anh\/chị) (muốn|cần|chọn)|nhé ạ?\.?$/im;

/** The customer ended it in their last sentence, asked nothing, and the restaurant asks
 *  nothing back: nothing to suggest. */
export function conversationClosing(exchanges: Exchange[]): boolean {
  const last = exchanges.at(-1);
  if (!last) return false;
  const tail = last.customer.trim().split(/(?<=[.!?])\s+/).at(-1) ?? "";
  return CLOSING.test(tail) && !last.customer.includes("?") && !ASKS.test(last.reply.trim());
}

const words = (text: string) => new Set(fold(text).replace(/[^\p{L}\p{N} ]/gu, " ").split(" ").filter(Boolean));
/** The reply says again most of what the customer's message said: most of its words are in
 *  the message, and they are much of the message too. */
function echoes(reply: string, message: string): boolean {
  const x = words(reply);
  const y = words(message);
  const shared = [...x].filter((w) => y.has(w)).length;
  return x.size >= 3 && shared / x.size >= 0.75 && shared / y.size >= 0.5;
}
/** A phone number has 10 digits from 0: a reply that repeats a wrong one would send it again.
 *  A number only the restaurant wrote (its hotline) is not the customer's. */
const digitRuns = (text: string) => (text.match(/\d[\d .]{6,}\d/g) ?? []).map((run) => run.replace(/\D/g, ""));
const badPhone = (text: string, restaurant: string, customer: string) =>
  digitRuns(text).some(
    (digits) => !/^0\d{9}$/.test(digits) && !(digitRuns(restaurant).includes(digits) && !digitRuns(customer).includes(digits)),
  );

const WAY_OUT = /^(thôi|để (mình|anh|chị|em|tôi|cháu))|suy nghĩ thêm|lúc khác|hỏi ý|đặt sau/i;
/** A chip that confirms the order the reply read back. */
const CONFIRMS = /xác nhận|đúng rồi|đồng ý|đặt (giúp|luôn)|chốt|confirm|yes/i;
/** The reply asks the customer to confirm ("anh xác nhận giúp em nhé"), not "the confirmation text". */
/** "chờ xác nhận ạ" is an order's status, not a question. */
const ASKS_CONFIRM = /(?<!chờ )xác nhận (giúp|lại|đơn|đặt|nhé|ạ)|đồng ý thì em (đặt|gộp)|confirm (the|your|this) order|shall i place/i;
/**
 * A mobile number, or the start of one ("Số đúng là 0912-345-"): six digits or more from 0 or
 * 84, spaces, dots and dashes allowed. Prices ("200.000đ") start with another digit, and the
 * restaurant's landline starts with 02.
 */
const mobileLike = (text: string) =>
  (text.match(/(?<![\d.,])\+?\d[\d\s.\-]{4,}\d?/g) ?? []).some((run) => {
    const digits = run.replace(/\D/g, "");
    return digits.length >= 6 && /^(0[13-9]|84)/.test(digits);
  });

/** The reply still asks for the customer's details: a yes now would only be asked for them again. */
const ASKS_DETAILS =
  /(xin|cần|cho (em )?(biết|xin)|vui lòng|gửi|nhắn|please|could|may i|need)[^.?!\n]{0,50}(tên|số (di động|điện thoại)|sđt|địa chỉ|name|phone|address)/i;
/** The reply sent the customer to the hotline for too many portions: no smaller order to tap either. */
const OVER_LIMIT = /(tối đa|quá|hơn|vượt) \d+ (phần|ly|tô|suất)|more than \d+ (portions|of one)/i;
/** Booking a time: the restaurant only makes an order now. */
const BOOKS_TIME = /(đổi|hẹn|chọn|đặt trước).{0,12}(giờ|thời gian|khung)|lúc \d+ ?(h|giờ)|change the (time|delivery time)|schedule/i;
/** The reply asks whether the customer is sure they want to cancel. */
const ASKS_CANCEL = /chắc( chắn)? (muốn )?huỷ|sure (you want )?to cancel/i;
const PRICE = /\d{1,3}([.,]\d{3})+ ?(đ|k|vnd)?|\d+ ?(k|đ|nghìn|ngàn)\b/i;
const fold = (text: string) => text.normalize("NFC").toLowerCase().replace(/\s+/g, " ").trim();

/**
 * The model's replies, minus any that could mislead or does not fit:
 * - a price, a sold-out dish, or a number or name the conversation never showed (a made-up
 *   phone, house number or order code);
 * - a dish with something the customer said they are allergic to or avoid, or with meat for a
 *   vegetarian;
 * - after an order was placed or cancelled, an offer to change, confirm or cancel it, or to ask
 *   how long it takes when the reply says so;
 * - cancelling, when nobody spoke of it; Vietnamese, to a customer writing English;
 * - too long, a repeat of another reply, or close to what the customer just sent.
 */
export function cleanSuggestions(raw: unknown, { exchanges, ticket, data }: SuggestInput): Suggestion[] {
  const written = raw && typeof raw === "object" && "replies" in raw && Array.isArray(raw.replies) ? raw.replies : [];
  const menu = data.menu ?? [];
  const seen = exchanges.map((e) => `${e.customer}\n${e.reply}`).join("\n");
  const said = exchanges.map((e) => e.customer).join("\n");
  const reply = exchanges.at(-1)?.reply ?? "";
  const self = customerPronoun(exchanges);
  const shown = new Set(seen.match(/\d+/g));
  // A small count ("1 chè", "2 phần") is the customer's to choose; any other number, or one
  // after "số" (a house), must have been written in the conversation.
  const known = (text: string) =>
    [...text.matchAll(/(số\s*)?(\d+)/gi)].every(([, after, n]) => shown.has(n) || (!after && n.length < 2 && n !== "0"));
  // "Mình tên Minh": a name the conversation never showed is made up.
  const named = (text: string) => [...text.matchAll(/tên (?:là |mình là )?(\p{Lu}\p{L}*)/gu)].every(([, name]) => seen.includes(name));
  const base = (dish: MenuItem) => fold(dish.name.replace(/ \(.*\)$/, ""));
  // Dishes the customer must not be offered: sold out, or holding what they avoid.
  const avoided = AVOIDS.test(said) ? AVOID_WORDS.filter(([word]) => word.test(said)).map(([, id]) => id) : [];
  const vegetarian = VEGETARIAN.test(said);
  const banned = menu
    .filter((d) => !d.available || d.allergens.some((a) => avoided.includes(a)) || (vegetarian && MEAT.test(`${d.name} ${d.description}`)))
    .map(base);
  const latest = ticket.orders[0];
  // An order code and "đã tạo / đã huỷ": "em đã ghi nhận phở" is a note, not an order.
  // "Gộp thêm vào đơn BNM-1001 nhé?": a placed order the reply offers to merge more into is
  // still open to a yes.
  // Offering a merge: a question about merging, not a merge already made ("đã gộp vào đơn…").
  const offersMerge = !/đã (tạo đơn )?gộp/i.test(reply) && (reply.match(/[^.!?\n]*\?/g) ?? []).some((question) => /gộp/i.test(question));
  // "Chắc muốn huỷ đơn BNM-1001 không?" names a placed order but waits for a yes or a no.
  const done = !offersMerge && !ASKS_CANCEL.test(reply) && ((ORDER_CODE.test(reply) && DONE.test(reply)) || (!!latest && !ticket.draft && reply.includes(latest.id)));
  // A looked-up order is not changed from a chip, except by the merge the reply itself offers.
  const looked = !offersMerge && LOOKED_UP.test(reply);
  const english = writesEnglish(exchanges);
  const dishNames = menu.map(base);
  const cancelTalk = CANCEL.test(said) || CANCEL.test(reply);
  const last = exchanges.at(-1)?.customer ?? "";
  const needsDetails = ASKS_DETAILS.test(reply);
  const out: Suggestion[] = [];
  // Of the started messages, the one for the detail the reply asks for first.
  const FIELDS: [RegExp, RegExp][] = [
    [/tên/i, /tên/i],
    [/số (di động|điện thoại|mình|anh|chị|em|là)|sđt|điện thoại|phone/i, /số (di động|điện thoại)|sđt|phone/i],
    [/địa chỉ|ở số|số nhà|giao (tới|đến|về)|address/i, /địa chỉ|số nhà|address/i],
  ];
  const askedAt = (text: string) => {
    const at = FIELDS.filter(([chip]) => chip.test(text)).map(([, asked]) => reply.search(asked)).filter((i) => i >= 0);
    return at.length ? Math.min(...at) : Infinity;
  };
  const firstUnfinished = written
    .filter((r) => r && typeof r === "object" && r.unfinished === true && typeof r.text === "string")
    .sort((a, b) => askedAt(a.text) - askedAt(b.text))[0];
  const sizes = new Set(menu.flatMap((d) => d.sizes?.map((s) => fold(s.name)) ?? []));
  // The sizes the customer named: a chip ordering another size changes their order for them.
  const SIZE_WORDS: [RegExp, string][] = [
    [/(?<!\p{L})(vừa|size m|cỡ m)(?!\p{L})/iu, "vừa"],
    [/(?<!\p{L})(lớn|size l|cỡ l)(?!\p{L})/iu, "lớn"],
  ];
  const sizesIn = (text: string) => SIZE_WORDS.filter(([w]) => w.test(text)).map(([, size]) => size);
  const saidSizes = sizesIn(said);
  const agreed = AGREED.test(last);
  const sameDish = (a: string, b: string) => {
    const strip = (t: string) => [...words(t)].filter((w) => !sizes.has(w) && !["cỡ", "size", "vừa", "lớn", "m", "l"].includes(w)).join(" ");
    return a !== b && strip(a) === strip(b);
  };
  for (const item of written) {
    if (!item || typeof item !== "object" || typeof item.text !== "string") continue;
    const unfinished = item.unfinished === true;
    // A started message ends where the customer types: digits the model began are dropped.
    let text = item.text.replace(/\s+/g, " ").trim();
    if (unfinished) text = text.replace(/[\s\d…:]+$/, "");
    // A yes or an order said at length keeps its first clauses: "Vậy anh đặt 20 tô phở bò tái
    // size vừa, qua lấy trưa nay" still says it without the second half.
    if (!unfinished && text.length > MAX_CHARS && /^((vâng|được|vậy|dạ|đúng rồi|ok),? )*(mình|anh|chị|em|tôi|chú|cô)? ?(xác nhận|đặt)/i.test(text)) {
      const parts = text.split(/,\s*/);
      while (parts.length > 1 && parts.join(", ").length > MAX_CHARS) parts.pop();
      text = parts.join(", ").replace(/[.,]$/, "");
    }
    // The model was told the customer's word for themselves and still wrote "mình": say it
    // their way ("Cho mình 1 tô" → "Cho chú 1 tô"), but not the restaurant's name, Bếp Nhà Mình.
    if (!english && self !== "mình")
      text = text.replace(/(?<!\p{L})(?<!nhà )(m)ình(?!\p{L})/giu, (_: string, m: string, at: number) => (at === 0 || m === "M" ? self[0].toUpperCase() + self.slice(1) : self));
    const folded = fold(text);
    if (!text || text.length > MAX_CHARS) continue;
    // A price only when the conversation already showed it ("thêm món gì để đủ 200.000đ?").
    const price = text.match(PRICE)?.[0];
    if ((price && !seen.includes(price)) || badPhone(text, exchanges.map((e) => e.reply).join("\n"), said) || !named(text)) continue;
    if (!known(price ? text.replace(price, "") : text)) continue;
    if (CLAIMS.test(text) && !AVOIDS.test(said) && !VEGETARIAN.test(said)) continue;
    if (AVOIDS.test(said) && SAFE_CLAIM.test(text)) continue;
    if ((text.match(VOICE) ?? []).some((phrase: string) => !fold(said).includes(fold(phrase)))) continue;
    // "Anh xác nhận giúp em nhé" to a customer who is not "em": the restaurant's sentence.
    if (self !== "em" && /(?<!\p{L})(giúp em|cho em xin)(?!\p{L})|^(?:(?:thôi|dạ|vâng|anh|chị|chú|cô|mình),? )?để em(?!\p{L})/iu.test(text)) continue;
    if (THEIR_QUESTION.test(text)) continue;
    // "Thêm 1 cơm tấm để đủ FREESHIP": the model has no prices to add up (asking is fine).
    if (/thêm \d+ .*(để|cho) (đủ|được)/i.test(text)) continue;
    const chipSizes = sizesIn(text);
    if (chipSizes.length && saidSizes.length && chipSizes.some((size) => !saidSizes.includes(size)) && !/đổi|sửa|change/i.test(text)) continue;
    if (agreed && WAY_OUT.test(text)) continue;
    if (banned.some((name) => folded.includes(name))) continue;
    if (done && (CHANGE.test(text) || WAY_OUT.test(text) || (WHEN.test(text) && /phút|minute/i.test(reply)))) continue;
    if (CANCEL.test(text) && !cancelTalk) continue;
    if (looked && CHANGE.test(text) && !(cancelTalk && CANCEL.test(text))) continue;
    if (english && VIETNAMESE.test(dishNames.reduce((t, name) => t.split(name).join(""), folded))) continue;
    if (!english && languageOf(text) === true) continue;
    // A mobile number is the customer's to type: one in a chip is made up, already sent, or the
    // one that was wrong. The restaurant's landline (028…) may be repeated.
    if (mobileLike(text)) continue;
    if (echoes(text, last) || out.some((s) => fold(s.text) === folded || sameDish(fold(s.text), folded))) continue;
    if (unfinished && item !== firstUnfinished) continue;
    if (needsDetails && !unfinished && CONFIRMS.test(text)) continue;
    if (OVER_LIMIT.test(reply) && /(?<![\d.,])[1-9]\d+(?![\d.,])\s+\p{L}/u.test(text)) continue;
    if (BOOKS_TIME.test(text)) continue;
    out.push(unfinished ? { label: `${text}…`, text: `${text} ` } : { label: text, text });
    if (out.length === MAX) break;
  }
  // Asked to confirm a read-back and no chip says yes: the yes goes first.
  if (!done && !needsDetails && ASKS_CONFIRM.test(reply) && !out.some((s) => CONFIRMS.test(s.text))) {
    const yes = english ? "Yes, please place it" : `Đúng rồi, đặt giúp ${self} nhé`;
    out.unshift({ label: yes, text: yes });
    out.splice(MAX);
  }
  // Asked to be sure about cancelling and no chip says yes: the yes goes first.
  if (ASKS_CANCEL.test(reply) && !out.some((s) => CONFIRMS.test(s.text) || CANCEL.test(s.text))) {
    const yes = english ? "Yes, cancel it" : `Đúng rồi, huỷ giúp ${self} nhé`;
    out.unshift({ label: yes, text: yes });
    out.splice(MAX);
  }
  // A way out alone ("Thôi, để mình suy nghĩ thêm") is no help: it needs a real answer beside it.
  return out.length === 1 && WAY_OUT.test(out[0].text) ? [] : out;
}

const usageOf = (message: Anthropic.Message): UsageRecord => ({
  model: message.model,
  inputTokens: message.usage.input_tokens,
  outputTokens: message.usage.output_tokens,
  cacheCreationInputTokens: message.usage.cache_creation_input_tokens ?? 0,
  cacheReadInputTokens: message.usage.cache_read_input_tokens ?? 0,
});

/**
 * Two or three likely next messages, written by the model for the reply just given. Its answer
 * is checked before it is shown (see cleanSuggestions); a failed or slow call shows nothing,
 * never an error: the chips are a help, the reply is what matters.
 */
export async function suggestReplies(client: MessagesClient, input: SuggestInput, signal?: AbortSignal): Promise<SuggestResult> {
  // Nothing to ask the model when the customer just closed the conversation.
  if (!input.exchanges.length || conversationClosing(input.exchanges)) return { suggestions: [], usage: [] };
  const timeout = AbortSignal.timeout(TIMEOUT_MS);
  try {
    const message = await (client as Anthropic).messages.create(
      {
        model: agentModel(),
        max_tokens: 400,
        thinking: { type: "disabled" },
        output_config: { effort: "low", format: { type: "json_schema", schema: SCHEMA } },
        system: [{ type: "text", text: SYSTEM, cache_control: { type: "ephemeral" } }],
        messages: [{ role: "user", content: suggestPrompt(input) }],
      },
      { signal: signal ? AbortSignal.any([signal, timeout]) : timeout, maxRetries: 0 },
    );
    const usage = [usageOf(message)];
    const text = message.content.find((b) => b.type === "text")?.text;
    if (message.stop_reason !== "end_turn" || !text) return { suggestions: [], usage };
    try {
      return { suggestions: cleanSuggestions(JSON.parse(text), input), usage };
    } catch {
      return { suggestions: [], usage };
    }
  } catch (error) {
    if (!signal?.aborted) console.error(`suggestions: ${error instanceof Error ? error.message : String(error)}`);
    return { suggestions: [], usage: [] };
  }
}
