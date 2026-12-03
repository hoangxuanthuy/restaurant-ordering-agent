import { RestaurantBackend } from "../../eval-kit/src/backend/restaurant-backend";
import { createBackendState, loadRestaurantData } from "../../eval-kit/src/runner/scenario-loader";
import type { Scenario, SeedOrder } from "../../eval-kit/src/runner/scenario-types";
import type { AgentContext } from "../../eval-kit/src/contract";

export const restaurantData = await loadRestaurantData();

/** Lunchtime on a weekday: the restaurant accepts orders. */
export const LUNCH = "2026-12-02T11:30:00+07:00";
/** After the 21:00 last-order time. */
export const LATE = "2026-12-02T21:15:00+07:00";

/**
 * A fresh backend that is not tied to any eval scenario. Agent tests must never depend on
 * scenario files (the course keeps a hidden holdout set), so we build the state by hand.
 */
export function makeBackend(now = LUNCH, seedOrders: SeedOrder[] = []) {
  const scenario = {
    id: "unit-test",
    title: "unit test",
    category: "info",
    now,
    seedOrders,
    user: { persona: "", goal: "", facts: {}, opening: "" },
    expect: { orders: [] },
    rubric: [],
  } satisfies Scenario;
  const state = createBackendState(restaurantData, scenario);
  return { state, backend: new RestaurantBackend(state) };
}

export function makeContext(now = LUNCH, seedOrders: SeedOrder[] = []): AgentContext & { state: ReturnType<typeof makeBackend>["state"] } {
  const { state, backend } = makeBackend(now, seedOrders);
  return { backend, now, conversationId: "unit-test#1", state };
}
