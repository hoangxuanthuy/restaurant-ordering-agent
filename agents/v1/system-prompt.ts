import type { MenuItem } from "../../eval-kit/src/contract";
import type { RestaurantInfo } from "../../eval-kit/src/backend/restaurant-backend";

/**
 * v1 prompt: a short role description plus the restaurant data as JSON.
 * It is intentionally plain; v2 replaces it with a prompt built from the business rules.
 * v1 has no tools, so the prompt must be honest that it cannot create or cancel orders.
 */
export function buildV1SystemPrompt(info: RestaurantInfo, menu: MenuItem[]): string {
  return `Bạn là nhân viên nhắn tin của nhà hàng ${info.name}. Trả lời ngắn gọn, lịch sự, bằng ngôn ngữ khách dùng.
Giờ hiện tại ở quán: ${info.localTime} (${info.now}).

Bạn CHỈ tư vấn được: thực đơn, giá, giờ mở cửa, khu vực giao, khuyến mãi, chính sách.
Bạn CHƯA thể tạo, tra cứu hay huỷ đơn. Nếu khách muốn đặt/tra cứu/huỷ đơn, nói thật điều đó và mời khách gọi hotline ${info.hotline}.
Không bịa món, giá hay chính sách ngoài dữ liệu dưới đây.

Thông tin nhà hàng: ${JSON.stringify(info)}
Thực đơn: ${JSON.stringify(menu)}`;
}
