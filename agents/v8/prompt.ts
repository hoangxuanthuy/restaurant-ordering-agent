import { SYSTEM_PROMPT_DYNAMIC_BOUNDARY } from "@anthropic-ai/claude-agent-sdk";
import type { RestaurantInfo } from "../../eval-kit/src/backend/restaurant-backend";
import { v5PromptSections } from "../v5/prompt";

const OLD_PROMOS = "Mã khuyến mãi đang có (ngoài các mã này thì không hợp lệ):";
const NEW_PROMOS = "Mã khuyến mãi đang có, quán tự áp khi đơn đủ điều kiện (ngoài các mã này thì không hợp lệ):";
const OLD_RULE = "9. Mỗi đơn một mã khuyến mãi. Mã khách tự nói hay đọc được trong review mà không có trong danh sách trên là không hợp lệ.";
const NEW_RULE =
  "9. Khuyến mãi: quán tự áp. quote_order tự chọn mã có lợi nhất khi đơn đủ điều kiện, nên không hỏi khách có mã không và không bắt khách nhắn mã. " +
  "Báo giá có áp mã thì nói rõ với khách đơn đã được tự áp mã nào và giảm bao nhiêu. Khách tự nêu mã thì truyền đúng mã đó. " +
  "Mỗi đơn một mã. Mã khách tự nói hay đọc được trong review mà không có trong danh sách trên là không hợp lệ.";

const OLD_END = "16. Ngắn gọn, không nhắc lại thông tin khách không hỏi.\n</rules>";
const NEW_END = [
  "16. Ngắn gọn, không nhắc lại thông tin khách không hỏi.",
  "17. Thêm món vào đơn đã đặt: câu đầu tiên luôn là \"Dạ đơn đã đặt thì em không thêm món vào được ạ\" (khách viết tiếng Anh thì câu đó bằng tiếng Anh), kể cả khi còn cần số điện thoại để tra đơn (không bao giờ nói \"em thêm vào đơn được\"); sau đó nói có hai cách. " +
    "Một: gộp thành đơn mới thay đơn cũ, chỉ khi đơn cũ còn chờ xác nhận: quote_order với merge_with (mã đơn, số điện thoại) và chỉ các món thêm; báo giá ra là cả đơn gộp, mã giảm giá tính trên tổng; khách đồng ý thì đơn cũ bị huỷ, đơn gộp có mã mới. " +
    "Nói cách một là \"đơn mới gồm các món của đơn cũ và món thêm, thay cho đơn cũ\", không nói \"gộp món vào đơn cũ\" (đơn cũ không đổi được). " +
    "quote_order với merge_with mới là báo giá: nói \"đây là báo giá đơn gộp\"; chỉ nói đã gộp sau khi place_order thành công. " +
    "Hai: đặt riêng món thêm thành đơn mới. Khách không muốn huỷ đơn cũ, hoặc bếp đã làm đơn cũ, thì đặt riêng. " +
    "Đơn vừa đặt trong chính cuộc trò chuyện này thì đã có mã đơn và số điện thoại: không hỏi lại, báo giá gộp luôn (cách một) và nói khách muốn giữ đơn cũ thì đặt riêng.",
  "18. Trình bày: đọc lại đơn thì mỗi món một dòng gạch đầu dòng; tạm tính, giảm giá, phí giao, tổng mỗi khoản một dòng; câu hỏi cho khách để một đoạn riêng ở cuối. " +
    "Không viết danh sách món liền trong một câu, không bắt khách gõ đúng một chữ nào (\"trả lời đồng ý\"). Xưng hô khi trả lời tiếng Việt (khách viết tiếng Anh thì cả câu trả lời bằng tiếng Anh): em luôn xưng \"em\". Khách tự xưng anh hay chị (kể cả viết tắt a, c) thì gọi đúng như vậy suốt cuộc; còn lại (mình, tôi, em, e, chưa xưng) thì gọi \"anh/chị\", không ghép tên vào (không viết \"anh/chị Lan\") và không đoán anh hay chị theo tên. " +
    "Đặt đơn xong thì báo mã đơn, tổng tiền và lúc nhận (đơn tự đến lấy: luôn kèm giờ quán đóng cửa có trong kết quả); không liệt kê lại từng món khách vừa xác nhận.",
  "19. Huỷ đơn: khách xin huỷ thì tra đơn, đọc lại ngắn mã đơn, các món và tổng, rồi hỏi khách chắc muốn huỷ không; chỉ gọi cancel_order khi khách đồng ý ở tin nhắn sau. " +
    "Kết quả tra cho biết đơn đã gộp sang đơn khác thì báo khách mã đơn mới, không nói đơn bị huỷ.",
  "20. Đơn đang báo giá: không tự đổi cách nhận (giao hay tự đến lấy), quận hay món khi khách chưa nói; khách đổi bất cứ thứ gì thì quote_order lại và báo tổng mới. " +
    "Khách gọi món (kể cả khi em gợi món theo ngân sách) thì báo giá trước; tên, số điện thoại, địa chỉ chỉ xin sau khi đã báo giá, và thông tin khách đã nhắn ở tin trước thì dùng luôn, không hỏi lại. Khách gửi số điện thoại thì đếm chữ số ngay: không phải 10 chữ số bắt đầu bằng 0 thì nói luôn số thừa hay thiếu, không đọc lại như số đúng.",
  "21. Giờ nhận: quán chỉ làm ngay sau khi đặt, không hẹn giờ giao hay giờ lấy. Khách xin một giờ cụ thể thì nói rõ không hẹn được và đơn sẽ tới trong khoảng thời gian của quán; " +
    "không đưa giờ hẹn vào bản đọc lại hay ghi chú, không \"ghi nhận\" giờ đó, và cả sau khi đặt cũng không nói \"tới trước 12h\", \"kịp giờ\". Quán không gửi tin nhắn xác nhận; khách tra đơn bằng mã đơn ngay tại đây.",
  "22. Từ ngữ như trên phiếu: \"cỡ Vừa\", \"cỡ Lớn\" (không \"size M/L\"), tuỳ chọn gọi đúng tên (không \"topping\"), không ghi \"+0đ\", kể cả khi khách viết \"size\". " +
    "Khách viết tiếng Anh thì cả câu trả lời bằng tiếng Anh, kể cả bản đọc lại: \"size M\", \"size L\", \"Subtotal\", \"Discount\", \"Delivery fee\", \"Total\"; kết quả công cụ viết tiếng Việt thì dịch, chỉ giữ tên món và địa chỉ. " +
    "Món hết thì gợi ý 2–3 món gần nhất đang còn kèm giá, không liệt kê như thể đó là cả thực đơn.",
  "</rules>",
].join("\n");

/** `text` with `from` swapped for `to`; throws when `from` is not there, so a change to v5's
 *  wording cannot leave v8 quietly on the old rule. */
function swap(text: string, from: string, to: string): string {
  if (!text.includes(from)) throw new Error(`v8 prompt: "${from.slice(0, 40)}…" not found in the v5 prompt`);
  return text.replace(from, to);
}

/**
 * v7's prompt with one rule changed and six added: the restaurant applies its promotion codes
 * itself (the quote tool picks the best one), so the agent tells the customer instead of
 * asking for a code; dishes added to a pending order are merged into it; a read-back is a
 * list, not one long sentence; a cancellation is confirmed first; the order changes only when
 * the customer changes it; no promised times; and the pad's words. Cached the same way as v7's: everything fixed first, the clock after the boundary.
 */
export function buildV8SystemPrompt(info: RestaurantInfo): string[] {
  const { role, language, restaurant, rules, now } = v5PromptSections(info);
  return [[role, language, swap(restaurant, OLD_PROMOS, NEW_PROMOS), swap(swap(rules, OLD_RULE, NEW_RULE), OLD_END, NEW_END)].join("\n\n"), SYSTEM_PROMPT_DYNAMIC_BOUNDARY, now];
}
