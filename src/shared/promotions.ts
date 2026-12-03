import type { Promotion, Quote } from "../../eval-kit/src/backend/restaurant-types";

/**
 * The backend books a free-delivery code (FREESHIP) as a discount equal to the delivery fee:
 * right for the total, wrong to read out. The customer should hear "free delivery", not
 * "20.000đ off, 20.000đ delivery".
 */
export const isFreeDelivery = (quote: Pick<Quote, "fulfillment" | "promoCode">, promotions: Promotion[]): boolean =>
  quote.fulfillment === "delivery" &&
  promotions.some((p) => p.type === "free_delivery" && p.code.toUpperCase() === quote.promoCode?.toUpperCase());
