import type { RestaurantBackend } from "../../eval-kit/src/backend/restaurant-backend";
import type { BackendResult, MenuItem, Order, OrderStatus, Promotion, Quote } from "../../eval-kit/src/backend/restaurant-types";
import { isFreeDelivery } from "../shared/promotions";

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
}

/** What the pad needs from the restaurant's data to name things. */
export type TicketData = { menu: MenuItem[]; promotions: Promotion[] };

export interface TicketOrder extends TicketQuote {
  id: string;
  status: OrderStatus;
  createdAt: string;
}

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
  return { lines, subtotal, discount, deliveryFee, total, fulfillment, district, promoCode, freeDelivery: isFreeDelivery(quote, promotions) };
}

const orderView = (data: TicketData, order: Order): TicketOrder => ({
  ...view(data, order.quote),
  id: order.id,
  status: order.status,
  createdAt: order.createdAt,
});

/** Applies one backend answer to the pad. Failed calls change nothing. */
export function updateTicket(ticket: Ticket, data: TicketData, method: string, result: unknown): void {
  const answer = result as BackendResult<Quote | Order>;
  if (!answer || typeof answer !== "object" || !("ok" in answer) || !answer.ok) return;
  if (method === "quoteOrder") {
    ticket.draft = view(data, answer.data as Quote);
    return;
  }
  if (method !== "placeOrder" && method !== "getOrder" && method !== "cancelOrder") return;
  const order = orderView(data, answer.data as Order);
  ticket.orders = [order, ...ticket.orders.filter((o) => o.id !== order.id)];
  if (method === "placeOrder") ticket.draft = null;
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
