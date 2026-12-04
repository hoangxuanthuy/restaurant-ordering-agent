import { isTimeInRange, localTimeHHMM } from "../../eval-kit/src/backend/text-and-time-utils";
import type { RestaurantData } from "../../eval-kit/src/backend/restaurant-types";

/** A dish as the page lists it: what a customer reads on a printed menu, nothing internal. */
export interface MenuEntry {
  id: string;
  name: string;
  category: string;
  description: string;
  /** One price, one per size, or none when the menu has no price for it. */
  prices: { size?: string; price: number }[];
  available: boolean;
}

/** What the page shows before the first message: the restaurant, its hours, menu and offers. */
export interface RestaurantView {
  name: string;
  address: string;
  hotline: string;
  hours: { open: string; close: string; lastOrder: string };
  localTime: string;
  acceptingOrders: boolean;
  pickupReadyMinutes: number;
  deliveryMinutes: string;
  deliveryMinSubtotal: number;
  deliveryZones: { district: string; fee: number }[];
  promotions: { code: string; description: string }[];
  menu: MenuEntry[];
}

/**
 * The restaurant's own data, read the same way the agent's tools read it, so a price on the
 * page is the price the agent quotes. `now` is an ISO time, as the restaurant clock gives it.
 */
export function restaurantView(data: RestaurantData, now: string): RestaurantView {
  const localTime = localTimeHHMM(now, data.timezone);
  return {
    name: data.name,
    address: data.address,
    hotline: data.hotline,
    hours: { open: data.hours.open, close: data.hours.close, lastOrder: data.hours.lastOrder },
    localTime,
    acceptingOrders: isTimeInRange(localTime, data.hours.open, data.hours.lastOrder),
    pickupReadyMinutes: data.pickupReadyMinutes,
    deliveryMinutes: data.deliveryMinutes,
    deliveryMinSubtotal: data.deliveryMinSubtotal,
    deliveryZones: data.deliveryZones.map(({ district, fee }) => ({ district, fee })),
    promotions: data.promotions.map(({ code, description }) => ({ code, description })),
    menu: data.menu.map((item) => ({
      id: item.id,
      name: item.name,
      category: item.category,
      description: item.description,
      prices: item.sizes?.length
        ? item.sizes.map((size) => ({ size: size.name, price: size.price }))
        : item.price === undefined
          ? []
          : [{ price: item.price }],
      available: item.available,
    })),
  };
}
