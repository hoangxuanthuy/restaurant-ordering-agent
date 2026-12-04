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

const say = (text: string): Suggestion => ({ label: text, text });

/** A message to finish: the caret goes right after `at`, the first blank to fill. */
const form = (label: string, text: string, at: string): Suggestion => ({ label, text, caret: text.indexOf(at) + at.length });

const MAX = 3;

/** Vietnamese letters with marks: a reply without any is in English, and so would be the answer.
 *  The restaurant's own name and address are left out first: an English reply has them too. */
const VIETNAMESE = /[ăâđêôơưàáạảãèéẹẻẽìíịỉĩòóọỏõùúụủũỳýỵỷỹ]/i;
const NAMES = /bếp nhà mình|nguyễn đình chiểu|quận \d+|bình thạnh|phú nhuận/gi;
/** A phone number written out: the reply already has it, so it is not asking for it. */
const PHONE = /\b0\d{2,3}[ .]?\d{3}[ .]?\d{3,4}\b/;
/** "Anh/chị xác nhận giúp em nhé?": the customer is asked for a yes, not told about a status. */
const CONFIRM = /(anh|chị|chú|cô|bạn|quý khách)[^.?!\n]{0,30}xác nhận[^?\n]{0,80}\?|xác nhận giúp em|xác nhận (đặt|huỷ|hủy)[^.?!\n]{0,40}\?/;
/** "Anh/chị muốn dùng món nào ạ?": a question about which dish, not a sentence about one. */
const WHICH_DISH = /(muốn|gọi|chọn|dùng|đặt|thích)(?![^.?!\n]{0,15}(bỏ|bớt|đổi|sửa|huỷ|hủy) món)[^.?!\n]{0,15}món (nào|gì)[^.!\n]{0,80}\?/;
const REQUEST = ["cho em xin", "cho em biết", "vui lòng cho", "gửi giúp em", "nhắn giúp em", "nhắn lại", "gửi lại", "kiểm tra lại", "vài thông tin", "em cần thêm thông tin", "cho em:"];
const PHONE_WORDS = ["số điện thoại", "số di động", "sđt"];

/**
 * Two or three likely next messages, from what the reply asks and what is on the order pad.
 * Worked out from the reply's words and the pad, not asked of the model: no extra call, nothing
 * the model could get wrong about prices or orders. A wrong guess is worse than none, so each
 * rule needs the reply to plainly ask for its answer; when none fits, nothing is offered.
 */
export function suggestReplies(reply: string, ticket: Ticket, { menu = [], promotions = [] }: Partial<TicketData> = {}): Suggestion[] {
  // Dish names have marks too: an English reply naming "Phở bò tái" is still English.
  const words = menu.reduce((text, dish) => text.split(dish.name.replace(/ \(.*\)$/, "")).join(""), reply.replace(NAMES, ""));
  if (!VIETNAMESE.test(words.replace(/phở/gi, ""))) return [];
  const said = reply.toLowerCase();
  const asks = (...words: string[]) => words.some((word) => said.includes(word));
  const requests = asks(...REQUEST);
  const cancelling = asks("huỷ", "hủy");
  // Not found or not matching: the reply quotes what was sent, and asks for it again.
  const notFound = asks("chưa tìm thấy", "không tìm thấy", "chưa khớp", "không khớp");
  const { draft } = ticket;
  const latest = ticket.orders[0];
  const pick = (...options: (Suggestion | false | null | undefined)[]) =>
    options.filter((o): o is Suggestion => !!o).slice(0, MAX);

  // Closed, or not taking orders: nothing to nudge towards.
  if (asks("ngưng nhận đơn", "ngừng nhận đơn", "quá giờ nhận đơn", "hết giờ nhận đơn", "chưa nhận đơn", "đã đóng cửa", "chưa mở cửa", "ngoài giờ")) {
    return [];
  }

  // Asked for details the reply does not already hold. They come before a yes: an order read
  // back "with your name and phone, and confirm" cannot be placed without them.
  if (requests && (notFound || !PHONE.test(reply))) {
    if (asks("mã đơn") && asks(...PHONE_WORDS)) {
      return pick(form("Điền mã đơn và số điện thoại", "Mã đơn BNM-, số điện thoại ", "BNM-"), !cancelling && say("Mình không nhớ mã đơn"));
    }
    const name = said.replaceAll("tên đường", "").includes("tên");
    if (name && (draft || asks(...PHONE_WORDS)) && !asks("ghi nhận tên", "đã có tên")) {
      // The pad says how it comes; before a quote, the reply does, by asking for an address.
      const pickup = draft ? draft.fulfillment === "pickup" : !asks("địa chỉ", "quận giao");
      return pick(
        pickup
          ? form("Điền tên và số điện thoại", "Tên: , số điện thoại: ", "Tên: ")
          : form("Điền tên, số điện thoại, địa chỉ", "Tên: , số điện thoại: , giao tới: ", "Tên: "),
        draft && say(pickup ? "Cho mình đổi sang giao tận nơi" : "Cho mình đổi sang tự đến lấy"),
        draft && say("Khoan, để mình sửa món"),
      );
    }
    if (asks(...PHONE_WORDS)) return pick(form("Điền số điện thoại", "Số điện thoại của mình là ", "là "));
  }

  // A yes asked for: cancelling an order, or placing the one read back.
  const confirm = said.match(CONFIRM)?.[0];
  if (confirm && !asks("chờ xác nhận")) {
    if (confirm.includes("huỷ") || confirm.includes("hủy")) return pick(say("Đúng rồi, huỷ giúp mình"), say("Thôi, mình giữ đơn"));
    if (draft) return pick(say("Đúng rồi, đặt luôn"), say("Mình muốn thêm món"), say("Khoan, để mình sửa"));
  }

  // Dishes put forward: the first ones the reply names, ready to order. Matched by the name
  // without its portion ("Chả giò", not "Chả giò (5 cuốn)"); not the ones already on the pad,
  // nor, below a minimum, the ones the reply names before it says what to add.
  // An allergy answer names dishes to keep away from, not to order.
  const allergy = /dấu vết|có chứa|không phù hợp|(nên|cần|phải) tránh/.test(said);
  const belowMinimum = asks("tối thiểu") && asks("chưa đủ", "chưa đạt", "để đủ", "cho đủ");
  const from = belowMinimum ? Math.max(0, Math.min(...["thêm", "ví dụ"].map((w) => said.indexOf(w)).filter((i) => i >= 0))) : 0;
  const onPad = new Set(draft?.lines.map((line) => line.name) ?? []);
  const named = menu
    .map((dish) => ({ dish, at: said.indexOf(dish.name.replace(/ \(.*\)$/, "").toLowerCase(), from) }))
    .filter(({ dish, at }) => !allergy && dish.available && at >= 0 && !onPad.has(dish.name))
    .sort((a, b) => a.at - b.at)
    .slice(0, 2)
    .map(({ dish }) => `1 ${dish.name}${dish.sizes?.length ? ` cỡ ${dish.sizes[0].name.toLowerCase()}` : ""}`);
  const dishes = () => pick(...named.map((dish) => ({ label: dish, text: `Cho mình ${dish}` })));
  const fulfil =
    asks("giao tận nơi hay", "hay tự đến lấy", "hay đến lấy", "tại quán hay", "hay giao tận nơi") ||
    /hình thức nhận(?! ?(hàng)?\*{0,2}:)/.test(said);

  // Below the delivery minimum: something to add, or come and get it instead.
  if (belowMinimum && asks("tự đến lấy")) {
    const add = named.length ? named.map((dish) => ({ label: `Thêm ${dish}`, text: `Cho mình thêm ${dish}` })) : [say("Gợi ý món thêm giúp mình")];
    return pick(...add, draft?.fulfillment !== "pickup" && say("Cho mình đổi sang tự đến lấy"));
  }

  // Asked which dish: the first ones named, ready to order; none named, ask for some.
  if (WHICH_DISH.test(said)) {
    if (named.length) return dishes();
    return pick(say("Gợi ý giúp mình vài món"), fulfil && say("Giao tận nơi"), fulfil && say("Mình tự đến lấy"));
  }
  if (asks("vừa hay lớn", "cỡ vừa hay", "size vừa hay")) return pick(say("Cỡ vừa"), say("Cỡ lớn"));
  if (fulfil) return pick(say("Giao tận nơi"), say("Mình tự đến lấy"));
  // Dishes put forward with a question, nothing ordered yet: the dishes.
  if (named.length && !draft && !latest && asks("gợi ý", "đề xuất") && reply.includes("?")) return dishes();
  if (requests) return []; // asked for something these rules cannot fill in

  // A price quote on the pad, not yet ordered. A code is offered only when one would apply.
  if (draft) {
    const codeFits =
      !draft.promoCode &&
      !asks("mã", "khuyến mãi") &&
      promotions.some((p) => draft.subtotal >= p.minSubtotal && (!p.fulfillment || p.fulfillment === draft.fulfillment));
    return pick(say("Đặt luôn nhé"), codeFits && say("Có mã giảm giá nào không?"), say("Mình muốn thêm món"));
  }

  // An order on its way. Cancelling is offered only when the reply speaks of it.
  if (latest && (latest.status === "pending" || latest.status === "preparing")) {
    return pick(
      latest.fulfillment === "delivery" && !asks("phút") && say(`Đơn ${latest.id} bao lâu nữa tới?`),
      asks("huỷ được", "hủy được", "muốn huỷ", "muốn hủy") && !asks("nếu cần", "chỉ huỷ được", "chưa thể huỷ", "không thể huỷ", "không huỷ được", "chưa được huỷ") && latest.status === "pending" && say(`Huỷ đơn ${latest.id}`),
      say("Mình muốn đặt thêm"),
    );
  }

  // Nothing on the pad yet.
  if (!latest) return pick(say("Gợi ý giúp mình vài món"), say("Mình muốn đặt món"));
  return [];
}
