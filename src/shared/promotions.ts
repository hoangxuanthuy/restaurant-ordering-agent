import type { Promotion, Quote } from "../../eval-kit/src/backend/restaurant-types";

/**
 * The backend books a free-delivery code (FREESHIP) as a discount equal to the delivery fee:
 * right for the total, wrong to read out. The customer should hear "free delivery", not
 * "20.000đ off, 20.000đ delivery".
 */
export const isFreeDelivery = (quote: Pick<Quote, "fulfillment" | "promoCode">, promotions: Promotion[]): boolean =>
  quote.fulfillment === "delivery" &&
  promotions.some((p) => p.type === "free_delivery" && p.code.toUpperCase() === quote.promoCode?.toUpperCase());

/** What a quote looks like before any code: enough to say which codes it qualifies for. */
export type PriceBasis = Pick<Quote, "subtotal" | "deliveryFee" | "fulfillment">;

/** What a code takes off this order, the way the backend counts it; null when it does not apply. */
export function promoSaving(promo: Promotion, basis: PriceBasis): number | null {
  if (basis.subtotal < promo.minSubtotal) return null;
  if (promo.fulfillment && promo.fulfillment !== basis.fulfillment) return null;
  if (promo.type === "percent") {
    const off = Math.round((basis.subtotal * (promo.value ?? 0)) / 100);
    return promo.maxDiscount === undefined ? off : Math.min(off, promo.maxDiscount);
  }
  return basis.fulfillment === "delivery" ? basis.deliveryFee : null;
}

/** The code that saves this order the most, if any saves anything. Ties go to the first listed. */
export function bestPromotion(promotions: Promotion[], basis: PriceBasis): { promo: Promotion; saving: number } | undefined {
  let best: { promo: Promotion; saving: number } | undefined;
  for (const promo of promotions) {
    const saving = promoSaving(promo, basis);
    if (saving && (!best || saving > best.saving)) best = { promo, saving };
  }
  return best;
}

/** Why a code does not apply to this order, in words for the customer; undefined when it does. */
export function promoShortfall(promo: Promotion, basis: PriceBasis): string | undefined {
  if (promo.fulfillment && promo.fulfillment !== basis.fulfillment) {
    return `${promo.code} chỉ dùng cho đơn ${promo.fulfillment === "delivery" ? "giao tận nơi" : "tự đến lấy"}`;
  }
  if (basis.subtotal < promo.minSubtotal) return `${promo.code} cần tạm tính từ ${vnd(promo.minSubtotal)}, đơn này ${vnd(basis.subtotal)}`;
  if (promo.type === "free_delivery" && basis.fulfillment !== "delivery") return `${promo.code} chỉ miễn phí giao, đơn này tự đến lấy`;
  return undefined;
}

/** What a code gives, in a few words: "giảm 10%", "miễn phí giao". */
export const promoPerk = (promo: Promotion): string =>
  promo.type === "percent" ? `giảm ${promo.value ?? 0}%` : "miễn phí giao";

/**
 * The code this order is closest to reaching by adding dishes, when it has none yet: the pad
 * says "thêm 15.000đ nữa để được giảm 10%". Only codes for how the order comes.
 */
export function nextPromotion(promotions: Promotion[], basis: PriceBasis): { promo: Promotion; missing: number } | undefined {
  let next: { promo: Promotion; missing: number } | undefined;
  for (const promo of promotions) {
    if (promo.fulfillment && promo.fulfillment !== basis.fulfillment) continue;
    if (promo.type === "free_delivery" && basis.fulfillment !== "delivery") continue;
    const missing = promo.minSubtotal - basis.subtotal;
    if (missing > 0 && (!next || missing < next.missing)) next = { promo, missing };
  }
  return next;
}

const vnd = (amount: number) => `${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}đ`;
