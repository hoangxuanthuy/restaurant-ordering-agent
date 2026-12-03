/**
 * Runtime configuration shared by every agent version.
 *
 * The agent model is Claude Haiku 5.5 throughout the project (a deliberate cost decision,
 * see docs/DECISIONS.md). AGENT_MODEL / AGENT_EFFORT exist so the same code can be
 * re-measured on another model or effort level without editing source.
 */
export type Effort = "low" | "medium" | "high" | "xhigh" | "max";

const EFFORTS: readonly Effort[] = ["low", "medium", "high", "xhigh", "max"];

export const DEFAULT_MODEL = "claude-haiku-5-5";

export function agentModel(): string {
  return process.env.AGENT_MODEL?.trim() || DEFAULT_MODEL;
}

export function agentEffort(fallback: Effort): Effort {
  const value = process.env.AGENT_EFFORT?.trim() as Effort | undefined;
  return value && EFFORTS.includes(value) ? value : fallback;
}
