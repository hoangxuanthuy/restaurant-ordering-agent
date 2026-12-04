import assert from "node:assert/strict";
import { test } from "node:test";
import type { MenuItem, Promotion } from "../eval-kit/src/backend/restaurant-types";
import { suggestReplies } from "../src/server/suggestions";
import { emptyTicket, type Ticket, type TicketOrder, type TicketQuote } from "../src/server/ticket";

const quote = (over: Partial<TicketQuote> = {}): TicketQuote => ({
  lines: [{ name: "Phở bò tái", quantity: 2, size: "Lớn", options: [], lineTotal: 130000 }],
  subtotal: 130000,
  discount: 0,
  deliveryFee: 15000,
  total: 145000,
  fulfillment: "delivery",
  district: "Quận 3",
  freeDelivery: false,
  ...over,
});
const order = (over: Partial<TicketOrder> = {}): TicketOrder => ({
  ...quote(),
  id: "BNM-1004",
  status: "pending",
  createdAt: "2026-12-04T11:30:00+07:00",
  ...over,
});
const withDraft = (over: Partial<TicketQuote> = {}): Ticket => ({ draft: quote(over), orders: [] });
const PROMOS: Promotion[] = [
  { code: "GIAM10", description: "Giảm 10%", type: "percent", value: 10, minSubtotal: 200000, maxDiscount: 50000 },
  { code: "FREESHIP", description: "Miễn phí giao", type: "free_delivery", minSubtotal: 300000, fulfillment: "delivery" },
];
const dish = (name: string, over: Partial<MenuItem> = {}): MenuItem => ({
  id: name, name, category: "main", description: "", aliases: [], options: [], allergens: [], available: true, ...over,
});
const MENU: MenuItem[] = [
  dish("Phở bò tái", { sizes: [{ id: "M", name: "Vừa", price: 55000 }, { id: "L", name: "Lớn", price: 65000 }] }),
  dish("Cơm tấm sườn nướng", { price: 55000 }),
  dish("Cơm gà xối mỡ", { price: 55000, available: false }),
];
const labels = (reply: string, ticket: Ticket) => suggestReplies(reply, ticket, { menu: MENU, promotions: PROMOS }).map((s) => s.label);

test("suggestReplies: an order lookup asks for the code and the phone; the code is a form to finish", () => {
  const [first, ...rest] = suggestReplies(
    "Em tra được đơn cho anh/chị. Anh/chị cho em xin mã đơn (VD BNM-1001) và số điện thoại đã dùng khi đặt đơn nhé.",
    emptyTicket(),
  );
  assert.equal(first.text, "Mã đơn BNM-, số điện thoại ");
  assert.equal(first.text.slice(0, first.caret), "Mã đơn BNM-");
  assert.deepEqual(rest.map((s) => s.label), ["Mình không nhớ mã đơn"]);
});

test("suggestReplies: asked for the recipient, the customer gets a form, by delivery or pickup", () => {
  const ask = "Để đặt đơn, anh/chị cho em xin: 1. Tên người nhận 2. Số di động 3. Địa chỉ cụ thể ở Quận 3";
  const [delivery, ...others] = suggestReplies(ask, withDraft());
  assert.equal(delivery.text, "Tên: , số điện thoại: , giao tới: ");
  assert.equal(delivery.text.slice(0, delivery.caret), "Tên: ");
  assert.deepEqual(others.map((s) => s.label), ["Cho mình đổi sang tự đến lấy", "Khoan, để mình sửa món"]);
  const [pickup] = suggestReplies(ask, withDraft({ fulfillment: "pickup" }));
  assert.equal(pickup.text, "Tên: , số điện thoại: ");
  assert.deepEqual(labels(ask, withDraft({ fulfillment: "pickup" }))[1], "Cho mình đổi sang giao tận nơi");
});

test("suggestReplies: an order read back for a yes, a size or a way to get it", () => {
  assert.deepEqual(labels("Em đọc lại đơn ... Anh/chị xác nhận giúp em nhé?", withDraft()), [
    "Đúng rồi, đặt luôn",
    "Mình muốn thêm món",
    "Khoan, để mình sửa",
  ]);
  assert.deepEqual(labels("Phở bò tái anh/chị lấy cỡ vừa hay lớn ạ?", emptyTicket()), ["Cỡ vừa", "Cỡ lớn"]);
  assert.deepEqual(labels("Anh/chị muốn giao tận nơi hay tự đến lấy ạ?", emptyTicket()), ["Giao tận nơi", "Mình tự đến lấy"]);
});

test("suggestReplies: a quote on the pad offers to order it, and a code only when none is used", () => {
  assert.deepEqual(labels("Tạm tính 230.000đ, phí giao 15.000đ.", withDraft({ subtotal: 230000 })), [
    "Đặt luôn nhé",
    "Có mã giảm giá nào không?",
    "Mình muốn thêm món",
  ]);
  assert.deepEqual(labels("Đã áp mã GIAM10.", withDraft({ promoCode: "GIAM10" })), ["Đặt luôn nhé", "Mình muốn thêm món"]);
});

test("suggestReplies: a placed order: when it comes, and cancelling while the kitchen has not started", () => {
  const placed = "Đơn của anh Minh đã được tạo, mã đơn BNM-1004, đang chờ xác nhận. Anh/chị giữ mã để tra cứu.";
  assert.deepEqual(labels(placed, { draft: null, orders: [order()] }), ["Đơn BNM-1004 bao lâu nữa tới?", "Mình muốn đặt thêm"]);
  assert.deepEqual(labels("Đơn chưa vào bếp nên anh/chị vẫn huỷ được ạ.", { draft: null, orders: [order()] }), [
    "Đơn BNM-1004 bao lâu nữa tới?",
    "Huỷ đơn BNM-1004",
    "Mình muốn đặt thêm",
  ]);
  assert.deepEqual(labels("Bếp đang làm món, khoảng 20 phút nữa xong.", { draft: null, orders: [order({ status: "preparing", fulfillment: "pickup" })] }), [
    "Mình muốn đặt thêm",
  ]);
  assert.deepEqual(labels("Đơn đã huỷ.", { draft: null, orders: [order({ status: "cancelled" })] }), []);
});

test("suggestReplies: details already in the reply are not asked for again", () => {
  // The read-back holds the name and the phone: the customer is asked for a yes.
  const readBack =
    "Em đọc lại đơn: - Phở gà vừa x1 - Người nhận: Lan - Số điện thoại: 0901234567 - Tự đến lấy. Anh/chị xác nhận đặt đơn này không ạ?";
  assert.deepEqual(labels(readBack, withDraft({ fulfillment: "pickup" })), ["Đúng rồi, đặt luôn", "Mình muốn thêm món", "Khoan, để mình sửa"]);
  // Read back without the name and phone yet: those first, the yes after.
  const [first] = labels(
    "Em tóm tắt đơn: - 1 × Phở gà: 50.000đ. Anh/chị cho em xin tên người nhận và số di động để em lên đơn nhé. Nếu đúng thì anh/chị xác nhận giúp em.",
    withDraft({ fulfillment: "pickup" }),
  );
  assert.equal(first, "Điền tên và số điện thoại");
  // Before any quote: the address asked for makes it a delivery.
  assert.deepEqual(labels("Anh/chị cho em xin: quận giao hàng, địa chỉ cụ thể, tên người nhận và số di động 10 số.", emptyTicket()), [
    "Điền tên, số điện thoại, địa chỉ",
  ]);
  assert.deepEqual(labels("Dạ, em cần thêm một vài thông tin để báo giá: 1. Quận nào? 2. Địa chỉ cụ thể. 3. Tên người nhận và số điện thoại di động.", emptyTicket()), [
    "Điền tên, số điện thoại, địa chỉ",
  ]);
  // The name is in, the phone is not.
  assert.deepEqual(labels("Em đã ghi nhận tên Tú. Anh/chị cho em xin thêm số di động để lên đơn nhé.", withDraft()), ["Điền số điện thoại"]);
  // An order just placed, or found: no lookup form.
  const found = "Dạ, mã đơn của anh là BNM-1004. Anh theo dõi bằng mã này cùng số điện thoại 0938222333 nhé.";
  assert.deepEqual(labels(found, { draft: null, orders: [order()] }), ["Đơn BNM-1004 bao lâu nữa tới?", "Mình muốn đặt thêm"]);
  // A cancellation asks for the phone: no recipient form, and the yes is about cancelling.
  assert.deepEqual(labels("Để huỷ đơn BNM-0905 anh/chị cho em xin số điện thoại đã đặt nhé.", withDraft()), ["Điền số điện thoại"]);
  assert.deepEqual(labels("Anh/chị xác nhận huỷ đơn BNM-1004 giúp em nhé?", { draft: null, orders: [order()] }), [
    "Đúng rồi, huỷ giúp mình",
    "Thôi, mình giữ đơn",
  ]);
});

test("suggestReplies: no chips where they would be wrong", () => {
  // Statuses and statements are not questions.
  assert.deepEqual(labels("Đơn BNM-0901 đang chờ xác nhận ạ.", withDraft()), ["Đặt luôn nhé", "Mình muốn thêm món"]);
  // English replies would get Vietnamese chips.
  assert.deepEqual(labels("Here is your quote. Shall I place it?", withDraft()), []);
  // Closed: nothing to order.
  assert.deepEqual(labels("Dạ quán đã ngưng nhận đơn hôm nay, mở cửa lại lúc 10:00 ạ.", emptyTicket()), []);
  // The code was just talked about, or no code fits the quote.
  assert.deepEqual(labels("Mã GIAM10 chưa áp dụng được cho đơn này ạ.", withDraft()), ["Đặt luôn nhé", "Mình muốn thêm món"]);
  assert.deepEqual(labels("Tạm tính 60.000đ.", withDraft({ subtotal: 60000 })), ["Đặt luôn nhé", "Mình muốn thêm món"]);
  assert.deepEqual(labels("Tạm tính 130.000đ.", withDraft({ fulfillment: "pickup" })), ["Đặt luôn nhé", "Mình muốn thêm món"]);
  assert.deepEqual(labels("I'm the order assistant for Bếp Nhà Mình, 88 Nguyễn Đình Chiểu, Quận 1.", emptyTicket()), []);
  // Not found: the reply quotes the phone it got, and still asks for both again.
  const [again] = labels("Dạ, em chưa tìm thấy đơn BNM-0905 với số 0988777666. Anh vui lòng kiểm tra lại giúp em mã đơn và số điện thoại ạ.", emptyTicket());
  assert.equal(again, "Điền mã đơn và số điện thoại");
});

test("suggestReplies: dishes put forward and the customer asked which: the first ones named", () => {
  const reply =
    "Dạ, em gợi ý: - Cơm gà xối mỡ (hết) - Cơm tấm sườn nướng: 55.000đ - Phở bò tái: 55.000đ (Vừa) / 65.000đ (Lớn). Anh/chị muốn dùng món nào, size và giao tận nơi hay tự đến lấy ạ?";
  const chips = suggestReplies(reply, emptyTicket(), { menu: MENU });
  assert.deepEqual(chips.map((s) => s.label), ["1 Cơm tấm sườn nướng", "1 Phở bò tái cỡ vừa"]);
  // Dishes listed and any question, nothing ordered yet: the dishes.
  assert.deepEqual(labels("Em gợi ý Phở bò tái, Cơm tấm sườn nướng. Anh/chị cho em biết khẩu vị để em gợi ý đúng hơn nhé?", emptyTicket()), [
    "1 Phở bò tái cỡ vừa",
    "1 Cơm tấm sườn nướng",
  ]);
  // An allergy answer: its dishes are not offered.
  assert.deepEqual(labels("Cơm tấm sườn nướng có chứa nước mắm, bếp không đảm bảo không có dấu vết. Chị muốn đặt món nào ạ?", emptyTicket()), [
    "Gợi ý giúp mình vài món",
  ]);
  // Asked about allergies is not an allergy answer: the dishes still come.
  assert.deepEqual(labels("Em gợi ý Phở bò tái. Anh/chị thích món nào, hoặc có dị ứng gì cần em lưu ý không ạ?", emptyTicket()), [
    "1 Phở bò tái cỡ vừa",
  ]);
  // The way to get it asked the other way round.
  assert.deepEqual(labels("Em gợi ý Phở bò tái. Anh/chị nhận tại quán hay giao tận nơi ạ?", emptyTicket()), ["Giao tận nơi", "Mình tự đến lấy"]);
  // Below the delivery minimum: what the reply says to add, or pick it up instead.
  assert.deepEqual(
    labels("Đơn 1 Phở bò tái chưa đủ tối thiểu 100.000đ để giao. Anh/chị thêm món, ví dụ Cơm tấm sườn nướng (55.000đ), hoặc chọn tự đến lấy ạ?", emptyTicket()),
    ["Thêm 1 Cơm tấm sườn nướng", "Cho mình đổi sang tự đến lấy"],
  );
  assert.deepEqual(labels("Giao tận nơi cần tối thiểu 100.000đ, đơn chưa đủ. Anh thêm món, hoặc tự đến lấy tại quán ạ?", emptyTicket()), [
    "Gợi ý món thêm giúp mình",
    "Cho mình đổi sang tự đến lấy",
  ]);
  // Asked which, with none named yet.
  assert.deepEqual(labels("Anh/chị muốn đặt món nào ạ? Cho em biết số lượng và hình thức nhận (giao tận nơi hay tự đến lấy) nhé.", emptyTicket()), [
    "Gợi ý giúp mình vài món",
    "Giao tận nơi",
    "Mình tự đến lấy",
  ]);
  // A sentence about a dish, not a question: the ordering nudge instead.
  assert.deepEqual(labels("Bếp dùng chung dụng cụ nên không đảm bảo món nào không có dấu vết đậu phộng. Có Phở bò tái.", emptyTicket()), [
    "Gợi ý giúp mình vài món",
    "Mình muốn đặt món",
  ]);
  assert.equal(chips[1].text, "Cho mình 1 Phở bò tái cỡ vừa");
});

test("suggestReplies: nothing on the pad yet: a nudge towards ordering", () => {
  assert.deepEqual(labels("Món không có đậu phộng: Phở bò tái, Phở gà.", emptyTicket()), ["Gợi ý giúp mình vài món", "Mình muốn đặt món"]);
});

test("suggestReplies: words near a rule's phrase do not turn it into another question", () => {
  // An allergy warning: the dishes to stay away from are not offered.
  assert.deepEqual(labels("Món có đậu phộng, chị nên tránh: Cơm tấm sườn nướng. Chị muốn đặt món nào ạ?", emptyTicket()), [
    "Gợi ý giúp mình vài món",
  ]);
  // Asked to place the order; the note about cancelling later is not the question.
  assert.deepEqual(labels("Anh/chị xác nhận đặt đơn này không ạ? Đơn chưa vào bếp thì vẫn huỷ được.", withDraft()), [
    "Đúng rồi, đặt luôn",
    "Mình muốn thêm món",
    "Khoan, để mình sửa",
  ]);
  // Past the hours for orders: nothing pushes to order.
  assert.deepEqual(labels("Dạ, quán đã ngừng nhận đơn hôm nay. Anh/chị muốn giao tận nơi hay tự đến lấy vào ngày mai ạ?", withDraft()), []);
  // Which dish to drop is not which dish to order.
  assert.deepEqual(labels("Đơn hiện có Phở bò tái và Trà đá. Anh/chị muốn bỏ món nào ạ?", withDraft()), ["Đặt luôn nhé", "Mình muốn thêm món"]);
  // "Hình thức nhận:" in a quote is read back, not asked.
  assert.deepEqual(labels("Em báo giá: Phở bò tái. Hình thức nhận: giao tận nơi Quận 3. Tổng 145.000đ.", withDraft({ promoCode: "GIAM10" })), [
    "Đặt luôn nhé",
    "Mình muốn thêm món",
  ]);
  // English naming a dish is still English.
  assert.deepEqual(labels("We have Phở bò tái and Cơm tấm sườn nướng. Which would you like?", emptyTicket()), []);
  // "Tên đường" is part of the address: the phone alone is asked for.
  assert.deepEqual(labels("Anh/chị cho em xin số điện thoại và địa chỉ cụ thể (số nhà, tên đường) ạ.", emptyTicket()), ["Điền số điện thoại"]);
  // Already picking up: no switch to picking up.
  assert.deepEqual(labels("Đơn chưa đủ tối thiểu 100.000đ. Anh thêm món, hoặc tự đến lấy ạ?", withDraft({ fulfillment: "pickup" })), [
    "Gợi ý món thêm giúp mình",
  ]);
  // The minimum mentioned for a new order, not missed: the question is which dish.
  assert.deepEqual(
    labels("Anh/chị muốn đặt thêm món gì ạ? Nếu giao tận nơi thì cần tạm tính tối thiểu 100.000đ, hoặc tự đến lấy.", emptyTicket()),
    ["Gợi ý giúp mình vài món"],
  );
  // Cancelling mentioned in passing after placing: not offered.
  assert.deepEqual(labels("Đơn BNM-1004 đã tạo. Anh giữ mã để tra cứu hoặc huỷ nếu cần.", { draft: null, orders: [order()] }), [
    "Đơn BNM-1004 bao lâu nữa tới?",
    "Mình muốn đặt thêm",
  ]);
});
