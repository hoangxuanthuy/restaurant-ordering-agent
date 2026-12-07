import assert from "node:assert/strict";
import { test } from "node:test";
import type Anthropic from "@anthropic-ai/sdk";
import type { MenuItem } from "../eval-kit/src/backend/restaurant-types";
import type { MessagesClient } from "../src/shared/anthropic-client";
import { cleanSuggestions, conversationClosing, customerPronoun, type SuggestInput, suggestPrompt, suggestReplies, writesEnglish } from "../src/server/suggestions";
import { emptyTicket, type TicketQuote } from "../src/server/ticket";

const dish = (name: string, over: Partial<MenuItem> = {}): MenuItem => ({
  id: name, name, category: "main", description: "", aliases: [], options: [], allergens: [], available: true, ...over,
});
const MENU: MenuItem[] = [
  dish("Phở bò tái", { sizes: [{ id: "M", name: "Vừa", price: 55000 }, { id: "L", name: "Lớn", price: 65000 }] }),
  dish("Chè ba màu", { price: 30000, description: "Chè đậu xanh, đậu đỏ" }),
  dish("Bún thịt nướng", { price: 50000, allergens: ["dau-phong"], description: "Bún thịt nướng rắc đậu phộng" }),
  dish("Gỏi cuốn (2 cuốn)", { price: 35000, allergens: ["tom"], description: "Gỏi cuốn tôm thịt" }),
  dish("Cơm gà xối mỡ", { price: 55000, available: false }),
];
const draft: TicketQuote = {
  lines: [{ name: "Chè ba màu", quantity: 2, options: [], lineTotal: 60000 }],
  subtotal: 60000, discount: 0, deliveryFee: 0, total: 60000, fulfillment: "pickup", freeDelivery: false,
};
const input = (customer: string, reply: string, over: Partial<SuggestInput> = {}): SuggestInput => ({
  exchanges: [{ customer, reply }],
  ticket: emptyTicket(),
  data: { menu: MENU, promotions: [] },
  ...over,
});
const ASKED = input("Tên Lan, 0901234567, mã BNM-1002", "Anh/chị muốn cỡ nào ạ?");
const texts = (replies: { text: string; unfinished?: boolean }[], given = ASKED) =>
  cleanSuggestions({ replies: replies.map((r) => ({ unfinished: false, ...r })) }, given).map((s) => s.text);

test("cleanSuggestions: a small count is the customer's choice, kept", () => {
  assert.deepEqual(texts([{ text: "Thêm 2 chè ba màu" }, { text: "Cho mình 1 phở cỡ lớn" }, { text: "Cho mình 10 phở" }]), ["Thêm 2 chè ba màu", "Cho mình 1 phở cỡ lớn"]);
});

test("cleanSuggestions: keeps plain replies, at most three, without repeats", () => {
  assert.deepEqual(texts([{ text: "Cỡ lớn nhé" }, { text: " cỡ  LỚN nhé " }, { text: "Cỡ vừa" }, { text: "Mình tự đến lấy" }, { text: "Giao tận nơi" }]), [
    "Cỡ lớn nhé",
    "Cỡ vừa",
    "Mình tự đến lấy",
  ]);
});

test("cleanSuggestions: drops prices, sold-out dishes, and numbers or names the conversation never showed, and mobile numbers", () => {
  assert.deepEqual(
    texts([
      { text: "Cho mình phở 65.000đ" },
      { text: "Lấy cỡ lớn 65k" },
      { text: "Cho mình cơm gà xối mỡ" },
      { text: "Số mình là 0912345678" },
      { text: "Tra đơn BNM-1003" },
      { text: "Số mình là 0901234567" },
      { text: "Tra đơn bnm-1002" },
      { text: "Giao tới số 12 Lê Lợi" },
      { text: "Giao tới số 5 Lê Lợi" },
      { text: "Mình tên Minh nhé" },
      { text: "Đúng rồi, tên Lan" },
      { text: "Thêm 2 chè ba màu" },
    ]),
    ["Tra đơn bnm-1002", "Đúng rồi, tên Lan", "Thêm 2 chè ba màu"],
  );
});

test("cleanSuggestions: drops what is too long, empty, or what the customer just sent", () => {
  assert.deepEqual(texts([{ text: "" }, { text: "x".repeat(61) }, { text: "tên lan, 0901234567, mã bnm-1002" }]), []);
});

test("cleanSuggestions: an unfinished reply leaves the caret after a space for the customer, one at most", () => {
  const out = cleanSuggestions(
    { replies: [{ text: "Số mình là 09", unfinished: true }, { text: "Giao tới…", unfinished: true }, { text: "Đúng rồi", unfinished: false }] },
    ASKED,
  );
  assert.deepEqual(out, [{ label: "Số mình là…", text: "Số mình là " }, { label: "Đúng rồi", text: "Đúng rồi" }]);
});

test("cleanSuggestions: no dish with what the customer is allergic to, nor meat for a vegetarian", () => {
  const allergic = input("Mình dị ứng đậu phộng nặng", "Dạ các món không có đậu phộng: Phở bò tái, Chè ba màu.");
  assert.deepEqual(texts([{ text: "Cho mình bún thịt nướng" }, { text: "Cho mình 1 phở bò tái" }], allergic), ["Cho mình 1 phở bò tái"]);
  const veg = input("Mình ăn chay, quán có món nào không?", "Dạ quán có chè ba màu ạ.");
  assert.deepEqual(texts([{ text: "Cho mình gỏi cuốn" }, { text: "Cho mình phở bò tái" }, { text: "Cho mình chè ba màu" }], veg), ["Cho mình chè ba màu"]);
  const asking = input("Quán có món chay không?", "Dạ quán chưa có món chay riêng ạ.");
  assert.deepEqual(texts([{ text: "Vậy cho mình gỏi cuốn" }, { text: "Mình ăn chay, có món nào không tôm?" }], asking), ["Vậy cho mình gỏi cuốn"], "a question is not a diet, and a chip does not claim one");
});

test("cleanSuggestions: after an order is placed, nothing that changes it or asks what the reply said", () => {
  const placed = input("Đúng rồi, đặt nhé", "Dạ em đã tạo đơn BNM-1001, giao trong khoảng 30–45 phút. Cảm ơn anh/chị!");
  assert.deepEqual(
    texts([{ text: "Thêm 1 chè ba màu" }, { text: "Xác nhận đơn nhé" }, { text: "Đơn bao lâu tới?" }, { text: "Huỷ đơn BNM-1001" }, { text: "Cảm ơn quán nhé" }], placed),
    ["Cảm ơn quán nhé"],
  );
});

test("cleanSuggestions: cancelling only when someone spoke of it; English to an English customer", () => {
  assert.deepEqual(texts([{ text: "Mình muốn huỷ đơn" }, { text: "Cỡ lớn nhé" }]), ["Cỡ lớn nhé"]);
  const asked = input("Cho mình huỷ đơn BNM-1002", "Anh/chị xác nhận huỷ đơn BNM-1002 không ạ?");
  assert.deepEqual(texts([{ text: "Đúng rồi, huỷ giúp mình" }], asked), ["Đúng rồi, huỷ giúp mình"]);
  const english = input("Hi, can I order two beef pho please?", "Sure! Which size would you like: Vừa or Lớn?");
  assert.deepEqual(texts([{ text: "Cỡ lớn nhé" }, { text: "Large, please" }, { text: "Phở bò tái large" }], english), ["Large, please", "Phở bò tái large"]);
});

test("cleanSuggestions: a mobile number is never offered, right or wrong; the restaurant's landline may be", () => {
  const wrong = input("Tên Sáu, số 090123456", "Dạ số 090123456 chỉ có 9 số, chú kiểm tra lại giúp em nhé.");
  assert.deepEqual(texts([{ text: "Số là 090123456" }, { text: "Số mình là 0901 234 567" }], { ...wrong, exchanges: [...wrong.exchanges, { customer: "0901 234 567", reply: "?" }] }), []);
  assert.deepEqual(texts([{ text: "Số đúng là 0912-345-", unfinished: true }, { text: "Thêm 2 chè ba màu" }], wrong), ["Thêm 2 chè ba màu"], "nor the start of one");
});

test("cleanSuggestions: the restaurant's hotline, and an amount it showed, may be repeated", () => {
  const hotline = input("Đặt 25 tô được không?", "Dạ quá 20 phần anh gọi hotline 028 3812 3456 giúp em nhé. Đơn từ 200.000đ được giảm 10%.");
  assert.deepEqual(texts([{ text: "Mình gọi hotline 028 3812 3456" }, { text: "Thêm món gì để đủ 200.000đ?" }], hotline), ["Mình gọi hotline 028 3812 3456", "Thêm món gì để đủ 200.000đ?"]);
});

test("cleanSuggestions: the restaurant's voice, two sizes of one dish, and a way out alone are dropped", () => {
  const chu = input("Chú lấy 1 mì Quảng", "Dạ chú muốn tự đến lấy hay giao tận nơi ạ?");
  assert.deepEqual(texts([{ text: "Cảm ơn chú, hẹn gặp lại ạ" }, { text: "Chú qua lấy" }], chu), ["Chú qua lấy"]);
  assert.deepEqual(texts([{ text: "Phở bò tái cỡ vừa" }, { text: "Phở bò tái cỡ lớn" }, { text: "Chè ba màu" }]), ["Phở bò tái cỡ vừa", "Chè ba màu"]);
  assert.deepEqual(texts([{ text: "Thôi, để mình suy nghĩ thêm" }]), []);
});

test("cleanSuggestions: of the started messages, the detail the reply asks for first", () => {
  const asks = input("Giao Quận 3 nhé", "Dạ cho em xin địa chỉ giao, rồi tên và số điện thoại ạ.");
  const out = cleanSuggestions({ replies: [{ text: "Tên mình là", unfinished: true }, { text: "Địa chỉ giao là", unfinished: true }] }, asks);
  assert.deepEqual(out.map((s) => s.text), ["Địa chỉ giao là "]);
});

test("conversationClosing: thanks with a question, or a reply that still asks, is not the end", () => {
  const closing = (customer: string, reply: string) => conversationClosing([{ customer, reply }]);
  assert.equal(closing("Thôi để mình tìm quán khác, cảm ơn nhé", "Dạ không sao ạ, hẹn gặp lại anh/chị!"), true);
  assert.equal(closing("thôi không sao. Vậy bạn cho mình hỏi giờ mở cửa", "Dạ quán mở 7:00–21:00 ạ."), false);
  assert.equal(closing("Cảm ơn em, đặt giúp chị", "Dạ chị cho em xin tên và số điện thoại nhé."), false);
});

test("writesEnglish: Vietnamese typed without marks is not English; an English \"a\" is", () => {
  assert.equal(writesEnglish([{ customer: "dc r, cam on e. ko can them gi nua", reply: "" }]), false);
  assert.equal(writesEnglish([{ customer: "Hi, can I order two pho please?", reply: "" }]), true);
  assert.equal(writesEnglish([{ customer: "Can I get a large beef pho for pickup?", reply: "" }]), true);
  const back = [{ customer: "Sorry, can you speak English? I want one large beef pho", reply: "" }, { customer: "cho e 2 pho bo tai L giao q3", reply: "" }];
  assert.equal(writesEnglish(back), false, "back to Vietnamese without marks");
  assert.equal(writesEnglish([back[0], { customer: "0912345678", reply: "" }]), true, "a number alone keeps the language before");
  const switched = [{ customer: "Cho mình 1 phở bò", reply: "" }, { customer: "Can you speak English? I would like it delivered", reply: "" }];
  assert.equal(writesEnglish(switched), true, "switched to English");
});

test("customerPronoun: the word the customer uses for themselves, else mình", () => {
  assert.equal(customerPronoun([{ customer: "Cho chú 1 tô mì Quảng, chú ra lấy.", reply: "" }]), "chú");
  assert.equal(customerPronoun([{ customer: "Em ơi, tên anh là Hùng", reply: "" }]), "anh");
  assert.equal(customerPronoun([{ customer: "Quán có phở không?", reply: "" }]), "mình");
  assert.equal(customerPronoun([{ customer: "số 1 quận 1 tên thuỷ 0395844243 anh lấy size L hết", reply: "" }]), "anh");
  assert.equal(customerPronoun([{ customer: "Bún bò Huế có cay không em", reply: "" }]), "mình", "em here is the restaurant");
});

test("cleanSuggestions: after a placed order, no adding; the size the customer said; a long yes is cut, not dropped", () => {
  const placed = input("Đặt luôn nhé", "Em đã đặt đơn xong ạ, mã BNM-1001.");
  assert.deepEqual(texts([{ text: "Mình muốn thêm gì nữa không?" }, { text: "Cảm ơn quán" }], placed), ["Cảm ơn quán"]);
  const vua = input("Anh lấy 20 tô vừa nha", "Dạ 20 tô phở bò tái size vừa, anh qua lấy hay giao ạ?");
  assert.deepEqual(
    texts([{ text: "Anh muốn đặt 20 tô phở bò tái size lớn" }, { text: "Vâng, anh đặt 20 tô phở bò tái size vừa, trưa nay qua lấy nhé." }], vua),
    ["Vâng, anh đặt 20 tô phở bò tái size vừa"],
  );
});

test("cleanSuggestions: no diet claim, no restaurant voice, no 'safe' promise to an allergic customer", () => {
  const shrimp = input("Gỏi cuốn có tôm không em?", "Dạ gỏi cuốn có tôm ạ.");
  assert.deepEqual(texts([{ text: "Mình không ăn tôm, có món nào khác?" }, { text: "Mình sẽ cân nhắc, cảm ơn em" }], shrimp), ["Mình sẽ cân nhắc, cảm ơn em"]);
  const allergic = input("Chị dị ứng đậu phộng", "Dạ phở bò tái không có đậu phộng ạ, chị đặt không?");
  assert.deepEqual(texts([{ text: "Chị xác nhận phở bò tái không có đậu phộng" }, { text: "Chị ơi cho em hỏi" }, { text: "Cho chị 1 phở bò tái" }], allergic), ["Cho chị 1 phở bò tái"]);
});

test("cleanSuggestions: asked to confirm with no yes among the chips, the yes goes first; no way out after a yes", () => {
  const read = input("Cho chú 1 mì Quảng, chú ra lấy", "Dạ 1 mì Quảng 60.000đ, tự đến lấy. Chú xác nhận giúp em nhé.");
  assert.deepEqual(texts([{ text: "Chú muốn hỏi giờ lấy" }], read), ["Đúng rồi, đặt giúp chú nhé", "Chú muốn hỏi giờ lấy"]);
  assert.deepEqual(texts([{ text: "Chú xác nhận giúp em nhé" }, { text: "Chú muốn hỏi giờ lấy" }], read), ["Đúng rồi, đặt giúp chú nhé", "Chú muốn hỏi giờ lấy"]);
  const notFound = input("Huỷ giúp anh đơn BNM-0903", "Dạ em chưa tìm thấy đơn, anh xem lại mã trên tin nhắn xác nhận (mã có dạng BNM-xxxx) ạ.");
  assert.deepEqual(texts([{ text: "Để anh hỏi lại vợ" }, { text: "Anh gọi hotline vậy" }], notFound), ["Để anh hỏi lại vợ", "Anh gọi hotline vậy"]);
  const yes = input("Đúng rồi, đặt luôn nhé", "Dạ anh cho em xin tên và số điện thoại ạ.");
  assert.deepEqual(texts([{ text: "Thôi, để mình suy nghĩ thêm" }, { text: "Tên mình là", unfinished: true }], yes).length, 1);
});

test("cleanSuggestions: after an order is placed, switching how it comes is a change too", () => {
  const placed = input("Đặt giúp anh nhé", "Đơn của anh Long đã được tạo: mã đơn BNM-1001. Hẹn anh ghé lấy món!");
  assert.deepEqual(texts([{ text: "Mình muốn đổi sang giao tận nơi" }, { text: "Cảm ơn quán nhé" }], placed), ["Cảm ơn quán nhé"]);
});

test("cleanSuggestions: close to what the customer just wrote is a repeat", () => {
  const long = input("Dạ cảm ơn em. Phở bò với chè ba màu có đậu phộng không em? Chị xác nhận chắc rồi mới đặt.", "Dạ cả hai không có đậu phộng ạ.");
  assert.deepEqual(texts([{ text: "Dạ, chị đặt 1 chè ba màu" }], long), ["Dạ, chị đặt 1 chè ba màu"], "naming a dish from a long question is not a repeat");
  const given = input("Để anh hỏi ý vợ rồi nhắn lại nhé", "Dạ vâng, anh cần gì cứ nhắn em nhé.");
  assert.deepEqual(texts([{ text: "Dạ ok, để anh hỏi ý vợ nhé" }, { text: "Cho anh xem thực đơn" }], given), ["Cho anh xem thực đơn"]);
});

test("cleanSuggestions: anything not shaped like the schema is nothing", () => {
  for (const raw of [null, "x", {}, { replies: "x" }, { replies: [1, { text: 2 }, null] }]) assert.deepEqual(cleanSuggestions(raw, ASKED), []);
});

test("suggestPrompt: the last four exchanges, the pad and the menu with what each dish holds, no prices", () => {
  const exchanges = Array.from({ length: 6 }, (_, i) => ({ customer: `khách ${i}`, reply: `quán ${i}` }));
  const prompt = suggestPrompt({ exchanges, ticket: { draft, orders: [] }, data: { menu: MENU, promotions: [] } });
  assert.ok(!prompt.includes("khách 1\n") && prompt.includes("khách 2") && prompt.includes("quán 5"));
  assert.match(prompt, /Quote, not yet ordered: 2 × Chè ba màu; pickup; total 60\.000đ/);
  assert.match(prompt, /- Phở bò tái · cỡ vừa \/ lớn\n- Chè ba màu · Chè đậu xanh, đậu đỏ\n- Bún thịt nướng · Bún thịt nướng rắc đậu phộng · có đậu phộng/);
  assert.match(prompt, /Sold out today: Cơm gà xối mỡ/);
  assert.ok(!prompt.includes("55.000"), "menu prices stay out: the model is not to quote them");
});

/** A client that answers with `text`, or throws, and keeps what it was asked. */
function fakeClient(answer: { text?: string; stop?: Anthropic.StopReason; error?: Error }) {
  const asked: { params: Anthropic.MessageCreateParamsNonStreaming; options?: { signal?: AbortSignal } }[] = [];
  const client = {
    messages: {
      async create(params: Anthropic.MessageCreateParamsNonStreaming, options?: { signal?: AbortSignal }) {
        asked.push({ params, options });
        if (answer.error) throw answer.error;
        return {
          model: "claude-haiku-5-5",
          stop_reason: answer.stop ?? "end_turn",
          content: answer.text === undefined ? [] : [{ type: "text", text: answer.text }],
          usage: { input_tokens: 300, output_tokens: 90, cache_creation_input_tokens: 0, cache_read_input_tokens: 842 },
        } as unknown as Anthropic.Message;
      },
    },
  };
  return { client: client as MessagesClient, asked };
}

test("suggestReplies: asks Haiku for JSON without thinking, and returns the cleaned replies with the usage", async () => {
  const { client, asked } = fakeClient({ text: JSON.stringify({ replies: [{ text: "Cỡ lớn nhé", unfinished: false }] }) });
  const result = await suggestReplies(client, ASKED);
  assert.deepEqual(result.suggestions, [{ label: "Cỡ lớn nhé", text: "Cỡ lớn nhé" }]);
  assert.deepEqual(result.usage, [{ model: "claude-haiku-5-5", inputTokens: 300, outputTokens: 90, cacheCreationInputTokens: 0, cacheReadInputTokens: 842 }]);
  const { params, options } = asked[0];
  assert.equal(params.model, "claude-haiku-5-5");
  assert.deepEqual(params.thinking, { type: "disabled" });
  assert.equal((params.output_config as { format: { type: string } }).format.type, "json_schema");
  assert.ok(options?.signal, "a slow call is cut off");
});

test("suggestReplies: bad JSON, a cut-off answer or an error suggest nothing; the usage still counts", async () => {
  for (const answer of [{ text: "{nope" }, { text: '{"replies":[{"text":"Cỡ', stop: "max_tokens" as const }, { text: undefined }]) {
    const result = await suggestReplies(fakeClient(answer).client, ASKED);
    assert.deepEqual(result.suggestions, []);
    assert.equal(result.usage.length, 1);
  }
  const original = console.error;
  console.error = () => {};
  try {
    assert.deepEqual(await suggestReplies(fakeClient({ error: new Error("overloaded") }).client, ASKED), { suggestions: [], usage: [] });
  } finally {
    console.error = original;
  }
  const { client, asked } = fakeClient({ text: "{}" });
  assert.deepEqual(await suggestReplies(client, { ...ASKED, exchanges: [] }), { suggestions: [], usage: [] });
  const bye = input("Thôi để mình tìm quán khác, cảm ơn nhé", "Dạ không sao ạ, hẹn gặp lại anh/chị!");
  assert.deepEqual(await suggestReplies(client, bye), { suggestions: [], usage: [] });
  assert.equal(asked.length, 0, "no conversation, or one the customer just closed: no call");
});

test("cleanSuggestions: the customer's own word for themselves, not 'mình'", () => {
  const chu = input("Cho chú 1 tô mì Quảng, chú ra lấy", "Dạ mì Quảng còn ạ, chú lấy size nào?");
  assert.deepEqual(texts([{ text: "Cho mình size lớn nhé" }, { text: "Mình lấy luôn" }], chu), ["Cho chú size lớn nhé", "Chú lấy luôn"]);
  const asks = input("Bên em có món chay không?", "Dạ quán chưa có món chay ạ.");
  assert.deepEqual(texts([{ text: "Mình cảm ơn em" }], asks), ["Mình cảm ơn em"], "'bên em' is the restaurant, not the customer");
});

test("cleanSuggestions: a merge offered for a looked-up order keeps its chips; 'sure to cancel?' keeps the way out", () => {
  const offer = input("Thêm 2 cà phê sữa đá vào đơn BNM-1001 nhé, số 0912345678", "Dạ đơn BNM-1001 hiện đang chờ xác nhận ạ. Anh muốn gộp thành đơn mới hay đặt riêng ạ?");
  assert.deepEqual(texts([{ text: "Gộp vào đơn cũ nhé" }, { text: "Đặt riêng giúp mình" }, { text: "Thôi để mình xem lại" }], offer), ["Gộp vào đơn cũ nhé", "Đặt riêng giúp mình", "Thôi để mình xem lại"]);
  const merged = input("Gộp nhé", "Dạ tổng đơn gộp 186.000đ. Anh đồng ý thì em đặt đơn gộp và huỷ đơn BNM-1001 (đang chờ xác nhận) nhé?");
  assert.deepEqual(texts([{ text: "Thôi giữ đơn cũ" }], merged), ["Đúng rồi, đặt giúp mình nhé", "Thôi giữ đơn cũ"]);
  const sure = input("Huỷ đơn BNM-1001 giúp mình, số 0912345678", "Dạ đơn BNM-1001 đang chờ xác nhận. Anh chắc chắn muốn huỷ không ạ?");
  assert.deepEqual(texts([{ text: "Thôi, giữ lại" }], sure), ["Đúng rồi, huỷ giúp mình nhé", "Thôi, giữ lại"]);
  assert.deepEqual(texts([{ text: "Có, huỷ giúp mình" }, { text: "Thôi, giữ lại" }], sure), ["Có, huỷ giúp mình", "Thôi, giữ lại"], "one yes, not two");
  const madeIt = input("Gộp luôn", "Dạ em đã tạo đơn gộp BNM-1002, đơn BNM-1001 đã gộp vào đơn này. Anh cần gì thêm không ạ?");
  assert.deepEqual(texts([{ text: "Thêm 1 chè nữa" }, { text: "Cảm ơn em" }], madeIt), ["Cảm ơn em"], "a merge already made is a placed order");
  const mergedNow = input("gộp luôn giúp chị nha", "Dạ em đã gộp đơn xong ạ. Đơn cũ BNM-1001 đã được gộp sang đơn mới.\n\nMã đơn mới: BNM-1003\nTổng: 258.000đ");
  assert.deepEqual(texts([{ text: "Dạ đúng rồi, cảm ơn em" }, { text: "Chị muốn gửi tới địa chỉ khác" }], mergedNow), ["Dạ đúng rồi, cảm ơn em"], "no other address for a placed order");
  const lookedMerged = input("Đơn BNM-1001 sao rồi, số 0912345678", "Dạ đơn BNM-1001 đã gộp sang đơn BNM-1002, đơn này đang chờ xác nhận. Anh cần em hỗ trợ gì thêm không ạ?");
  assert.deepEqual(texts([{ text: "Đổi sang giao tận nơi" }, { text: "Cảm ơn em" }], lookedMerged), ["Cảm ơn em"]);
  const anh = input("Cho anh 1 phở bò tái", "Dạ anh lấy cỡ vừa hay lớn ạ?");
  assert.deepEqual(texts([{ text: "Cảm ơn Bếp Nhà Mình" }], anh), ["Cảm ơn Bếp Nhà Mình"], "the restaurant's name is not a pronoun");
});

test("cleanSuggestions: the customer does not call the restaurant 'chị' or 'anh'; it says 'em'", () => {
  const merge = input("à thêm 1 bánh flan nữa", "Dạ đơn đã đặt thì em không thêm món vào được ạ. Em gộp thành đơn mới nhé?");
  assert.deepEqual(texts([{ text: "Gộp đơn mới đi chị" }, { text: "Ok gộp luôn anh" }, { text: "Gộp đơn mới đi em" }], merge), ["Gộp đơn mới đi em"]);
  const own = input("Gộp đơn đi chị", "Dạ em gộp nhé?");
  assert.deepEqual(texts([{ text: "Ừ gộp luôn đi chị" }], own), ["Ừ gộp luôn đi chị"], "the customer's own words stay");
});

test("cleanSuggestions: no restaurant questions, no 'không dị ứng' claim, and 'chuyển khoản' is not cancelling", () => {
  const order = input("Cho anh 1 phở bò tái", "Dạ anh lấy size vừa hay lớn ạ?");
  assert.deepEqual(texts([{ text: "Anh muốn đổi thêm gì không?" }, { text: "Thôi, để em hỏi vợ anh đã" }, { text: "Anh có thể đổi sang size vừa không?" }], order), ["Anh có thể đổi sang size vừa không?"]);
  const xeo = input("Bánh xèo có gì em?", "Dạ bánh xèo có tôm, thịt và trứng ạ.");
  assert.deepEqual(texts([{ text: "Mình không dị ứng, cho mình 1 bánh xèo" }, { text: "Mình chuyển khoản được không?" }], xeo), ["Mình chuyển khoản được không?"]);
});

test("cleanSuggestions: a looked-up order is not changed from a chip, but cancelling it may be offered when asked", () => {
  const lookup = input("Đơn BNM-1001 của chị sao rồi em, số 0901234567", "Dạ đơn BNM-1001 hiện đang được chuẩn bị ạ.");
  assert.deepEqual(texts([{ text: "Chị muốn đổi địa chỉ giao hàng" }, { text: "Cảm ơn em" }], lookup), ["Cảm ơn em"]);
  const cancel = input("Chị muốn huỷ đơn BNM-1001, số 0901234567", "Dạ đơn BNM-1001 hiện đang chờ xác nhận, chị chắc chắn muốn huỷ không ạ?");
  assert.deepEqual(texts([{ text: "Đúng rồi, huỷ giúp chị" }], cancel), ["Đúng rồi, huỷ giúp chị"]);
});

test("cleanSuggestions: no yes while the reply still asks for a name or a phone, only the start of the details", () => {
  const asks = input(
    "cho mình 2 phở bò tái cỡ lớn, tự đến lấy",
    "Dạ tổng 130.000đ.\n\nAnh cho em xin tên người nhận và số di động để em đặt đơn. Anh xác nhận giúp em đơn trên nhé.",
  );
  assert.deepEqual(
    texts([{ text: "Đúng rồi, mình xác nhận đơn này nhé" }, { text: "Tên mình là", unfinished: true }, { text: "Để mình xem lại đơn đã" }], asks),
    ["Tên mình là ", "Để mình xem lại đơn đã"],
  );
  const read = input("Tên Lan, 0901234567", "Dạ đơn của chị Lan tổng 130.000đ. Chị xác nhận giúp em nhé.");
  assert.equal(texts([{ text: "Xem lại món" }], read)[0], "Đúng rồi, đặt giúp mình nhé", "details given: the yes goes first");
});

test("cleanSuggestions: after a refusal for too many portions, no smaller order; no booked time; a yes to 'sure to cancel?'", () => {
  const limit = input("Cho mình 25 ly trà đá", "Dạ mỗi món em chỉ nhận tối đa 20 phần qua tin nhắn, anh/chị gọi hotline 028 3812 3456 giúp em nhé.");
  assert.deepEqual(texts([{ text: "Vậy mình lấy 20 ly trà đá" }, { text: "Mình gọi hotline 028 3812 3456" }], limit), ["Mình gọi hotline 028 3812 3456"]);
  assert.deepEqual(texts([{ text: "Mình muốn đổi giờ giao" }, { text: "Giao lúc 12h nhé" }, { text: "Đơn bao lâu tới?" }]), ["Đơn bao lâu tới?"]);
  const sure = input("Huỷ đơn BNM-1003 giúp mình, số 0901234567", "Dạ đơn BNM-1003 gồm 1 phở gà, tổng 50.000đ. Anh/chị chắc muốn huỷ đơn này không ạ?");
  assert.equal(texts([{ text: "Để mình xem lại đã" }], sure)[0], "Đúng rồi, huỷ giúp mình nhé");
});

