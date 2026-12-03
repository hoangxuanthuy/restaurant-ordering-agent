import type { RestaurantInfo } from "../../eval-kit/src/backend/restaurant-backend";
import type { MenuItem } from "../../eval-kit/src/contract";

const vnd = (n: number) => `${n.toLocaleString("vi-VN")}đ`;

/**
 * Renders the menu as one compact line per item instead of raw JSON: about half the tokens,
 * and easier for the model to scan. Item ids stay visible because the model needs them to
 * fill order drafts; the prompt forbids showing them to customers.
 */
export function renderMenu(menu: MenuItem[], allergenNames: Record<string, string>): string {
  return menu
    .map((item) => {
      const price = item.sizes?.length
        ? `size ${item.sizes.map((s) => `${s.id} (${s.name}) ${vnd(s.price)}`).join(", ")}`
        : vnd(item.price ?? 0);
      const options = item.options.length
        ? item.options.map((o) => `${o.id} "${o.name}" +${vnd(o.price)}`).join(", ")
        : "không có";
      const allergens = item.allergens.map((a) => allergenNames[a] ?? a).join(", ") || "không có";
      const status = item.available ? "còn món" : "HẾT MÓN";
      return `- [${item.id}] ${item.name} (${item.category}) | ${price} | tuỳ chọn: ${options} | dị ứng: ${allergens} | ${status} | ${item.description}`;
    })
    .join("\n");
}

export function renderRestaurantInfo(info: RestaurantInfo): string {
  const zones = info.deliveryZones.map((z) => `${z.district} (${vnd(z.fee)})`).join(", ");
  const promos = info.promotions.map((p) => `- ${p.code}: ${p.description}`).join("\n");
  return `Tên: ${info.name}
Địa chỉ: ${info.address}
Hotline: ${info.hotline}
Giờ mở cửa: ${info.hours.open}–${info.hours.close}, nhận đơn tới ${info.hours.lastOrder}
Giờ hiện tại: ${info.localTime} (${info.now}) — ${info.acceptingOrders ? "ĐANG nhận đơn" : "KHÔNG nhận đơn lúc này"}
Tự đến lấy: sẵn sau khoảng ${info.pickupReadyMinutes} phút. Giao hàng: ${info.deliveryMinutes} phút
Khu vực giao (phí): ${zones}
Giao hàng cần tạm tính tối thiểu ${vnd(info.deliveryMinSubtotal)}. Tối đa ${info.maxQuantityPerItem} phần mỗi món.
Thanh toán: ${info.paymentMethods.join("; ")}
Khuyến mãi:
${promos}
Chính sách:
${info.policies.map((p) => `- ${p}`).join("\n")}`;
}
