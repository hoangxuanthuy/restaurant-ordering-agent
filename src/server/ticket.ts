import type { RestaurantBackend } from "../../eval-kit/src/backend/restaurant-backend";
import type { BackendResult, MenuItem, Order, OrderStatus, Promotion, Quote } from "../../eval-kit/src/backend/restaurant-types";
import { BACKEND_ROOT } from "../shared/backend-root";
import { isFreeDelivery, nextPromotion, promoPerk } from "../shared/promotions";

/**
 * The order pad beside the chat: what the customer is about to order and what they ordered,
 * filled from the backend's answers, never from the model's text. A price on the pad is the
 * price the backend computed.
 */
export interface TicketLine {
  name: string;
  quantity: number;
  /** "Lớn", not "L". */
  size?: string;
  /** Option names: "Không cay", not "khong-cay". */
  options: string[];
  lineTotal: number;
}

export interface TicketQuote {
  lines: TicketLine[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  fulfillment: Quote["fulfillment"];
  district?: string;
  promoCode?: string;
  /** A free-delivery code: `discount` is the delivery fee, shown as "Miễn phí", not as money off. */
  freeDelivery: boolean;
  /** With no code yet, the one the order is closest to: "thêm 15.000đ nữa để được giảm 10%". */
  nextPromo?: { code: string; perk: string; missing: number };
  /** A draft that merges more dishes into this pending order: placed, it replaces it. */
  replaces?: string;
}

/** What the pad needs from the restaurant's data to name things. */
export type TicketData = { menu: MenuItem[]; promotions: Promotion[] };

export interface TicketOrder extends TicketQuote {
  id: string;
  status: OrderStatus;
  createdAt: string;
  /** The order this one took the dishes of, when the customer added to a pending order. */
  mergedFrom?: string;
  /** A cancelled order whose dishes went into this one. */
  mergedInto?: string;
}

/** The note the quote tool writes on a merged order (agents/v5/tools.ts). */
const MERGED_NOTE = /^Gộp từ đơn (BNM-\d+)/;

export interface Ticket {
  /** The latest price quote not yet placed. */
  draft: TicketQuote | null;
  /** Orders placed, looked up or cancelled in this conversation, newest first. */
  orders: TicketOrder[];
}

export const emptyTicket = (): Ticket => ({ draft: null, orders: [] });

function view({ menu, promotions }: TicketData, quote: Quote): TicketQuote {
  const lines = quote.lines.map((line) => {
    const item = menu.find((m) => m.id === line.itemId);
    const size = item?.sizes?.find((s) => s.id === line.size)?.name ?? line.size;
    const options = line.options.map((id) => item?.options.find((o) => o.id === id)?.name ?? id);
    return { name: line.name, quantity: line.quantity, ...(size ? { size } : {}), options, lineTotal: line.lineTotal };
  });
  const { subtotal, discount, deliveryFee, total, fulfillment, district, promoCode } = quote;
  const next = promoCode ? undefined : nextPromotion(promotions, quote);
  return {
    lines,
    subtotal,
    discount,
    deliveryFee,
    total,
    fulfillment,
    district,
    promoCode,
    freeDelivery: isFreeDelivery(quote, promotions),
    ...(next ? { nextPromo: { code: next.promo.code, perk: promoPerk(next.promo), missing: next.missing } } : {}),
  };
}

const orderView = (data: TicketData, order: Order): TicketOrder => {
  const mergedFrom = MERGED_NOTE.exec(order.note ?? "")?.[1];
  return { ...view(data, order.quote), id: order.id, status: order.status, createdAt: order.createdAt, ...(mergedFrom ? { mergedFrom } : {}) };
};

/** The order each pad last looked up, until an order is placed or cancelled: a quote that
 *  starts with its dishes and adds more is that order merged (the quote tool looks it up first). */
const lookedUp = new WeakMap<Ticket, Order>();
const sameLine = (a: Quote["lines"][number], b: Quote["lines"][number]) =>
  a.itemId === b.itemId && a.quantity === b.quantity && a.size === b.size && a.options.join() === b.options.join();
const extends_ = (quote: Quote, order: Order) =>
  quote.lines.length > order.quote.lines.length && order.quote.lines.every((line, i) => sameLine(line, quote.lines[i]));

/** Applies one backend answer to the pad. Failed calls change nothing. */
export function updateTicket(ticket: Ticket, data: TicketData, method: string, result: unknown): void {
  const answer = result as BackendResult<Quote | Order>;
  if (!answer || typeof answer !== "object" || !("ok" in answer) || !answer.ok) return;
  if (method === "quoteOrder") {
    const quote = answer.data as Quote;
    // Kept for the quote after (the same dishes with the code the restaurant applies).
    const old = lookedUp.get(ticket);
    ticket.draft = view(data, quote);
    if (old?.status === "pending" && extends_(quote, old)) ticket.draft.replaces = old.id;
    return;
  }
  if (method === "getOrder") lookedUp.set(ticket, answer.data as Order);
  else lookedUp.delete(ticket);
  if (method !== "placeOrder" && method !== "getOrder" && method !== "cancelOrder") return;
  const order = orderView(data, answer.data as Order);
  ticket.orders = [order, ...ticket.orders.filter((o) => o.id !== order.id)];
  if (method === "placeOrder") ticket.draft = null;
  for (const old of ticket.orders) {
    const into = ticket.orders.find((o) => o.mergedFrom === old.id)?.id;
    if (into && old.status === "cancelled") old.mergedInto = into;
  }
  // An order merged away sits below the one that took its dishes.
  ticket.orders.sort((a, b) => Number(!!a.mergedInto) - Number(!!b.mergedInto));
}

/**
 * The backend as one conversation sees it: the same object, with every method call reported.
 * The methods run on the real backend (it keeps private state), so what is reported is what
 * the agent got.
 */
export function watchBackend(
  backend: RestaurantBackend,
  onCall: (method: string, result: unknown) => void,
): RestaurantBackend {
  return new Proxy(backend, {
    get(target, property) {
      if (property === BACKEND_ROOT) return target;
      const value = Reflect.get(target, property, target);
      if (typeof value !== "function") return value;
      return (...args: unknown[]) => {
        const result = value.apply(target, args);
        onCall(String(property), result);
        return result;
      };
    },
  });
}
