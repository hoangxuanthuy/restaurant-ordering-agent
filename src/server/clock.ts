/**
 * The restaurant's clock, as an ISO timestamp in Vietnam time (+07:00), the format the backend
 * and the agents expect.
 *
 * - unset or "live": the real time;
 * - "HH:MM" (e.g. "11:30"): today, at that time, every time. For a demo that should take orders
 *   whenever it is opened, since the restaurant only takes them from 07:00 to 21:00;
 * - a full ISO timestamp: exactly that moment, for tests.
 */
export type Clock = () => string;

const VIETNAM_OFFSET_MS = 7 * 3_600_000;

/** `date` written as a +07:00 ISO timestamp, to the second. */
export function vietnamIso(date: Date): string {
  return `${new Date(date.getTime() + VIETNAM_OFFSET_MS).toISOString().slice(0, 19)}+07:00`;
}

export function restaurantClock(setting = "live", realNow: () => Date = () => new Date()): Clock {
  if (setting === "live") return () => vietnamIso(realNow());
  if (/^([01]\d|2[0-3]):[0-5]\d$/.test(setting)) {
    return () => `${vietnamIso(realNow()).slice(0, 10)}T${setting}:00+07:00`;
  }
  if (!Number.isNaN(Date.parse(setting))) return () => vietnamIso(new Date(setting));
  throw new Error(`RESTAURANT_TIME must be "live", "HH:MM" or an ISO timestamp, not "${setting}"`);
}
