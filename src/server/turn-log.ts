import { appendFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";
import type { UsageRecord } from "../../eval-kit/src/contract";
import { costOfRecord, type PricingTable } from "../../eval-kit/src/metrics/usage-cost-calculator";

/**
 * One line per customer message, for whoever runs the service: what the turn cost, how long it
 * took, what it called. JSON so it can be filtered (`jq 'select(.latencyMs > 8000)'`) or shipped
 * to a log store as is. It holds no message text: the step log and the audit log keep that.
 */
export interface TurnRecord {
  at: string;
  session: string;
  turn: number;
  /** The replies suggested after the turn's answer: a second line for the same turn. */
  part?: "suggestions";
  latencyMs: number;
  inputTokens: number;
  cacheReadTokens: number;
  cacheWriteTokens: number;
  outputTokens: number;
  /** Share of prompt tokens read from the cache. */
  cacheHit: number;
  costUsd: number;
  /** Backend methods called, in order, with whether each succeeded. */
  backend: { method: string; ok: boolean }[];
  /** Running totals for the conversation. */
  sessionTurns: number;
  sessionCostUsd: number;
  error?: string;
}

export type TurnMetrics = Omit<TurnRecord, "at" | "session" | "turn" | "part" | "sessionTurns" | "sessionCostUsd" | "error">;

const sum = (usage: UsageRecord[], pick: (u: UsageRecord) => number | undefined) => usage.reduce((n, u) => n + (pick(u) ?? 0), 0);

export function turnMetrics(
  pricing: PricingTable,
  usage: UsageRecord[],
  latencyMs: number,
  backend: TurnRecord["backend"],
): TurnMetrics {
  const inputTokens = sum(usage, (u) => u.inputTokens);
  const cacheReadTokens = sum(usage, (u) => u.cacheReadInputTokens);
  const cacheWriteTokens = sum(usage, (u) => u.cacheCreationInputTokens);
  const prompt = inputTokens + cacheReadTokens + cacheWriteTokens;
  return {
    latencyMs,
    inputTokens,
    cacheReadTokens,
    cacheWriteTokens,
    outputTokens: sum(usage, (u) => u.outputTokens),
    cacheHit: prompt ? Math.round((cacheReadTokens / prompt) * 1000) / 1000 : 0,
    costUsd: Math.round(sum(usage, (u) => costOfRecord(pricing, u)) * 1e6) / 1e6,
    backend,
  };
}

export interface TurnLog {
  write(record: TurnRecord): void;
}

/** To stdout (what `docker logs` shows) and, when `path` is set, appended to that file. */
export function createTurnLog(path?: string, out: (line: string) => void = (line) => process.stdout.write(`${line}\n`)): TurnLog {
  if (path) mkdirSync(dirname(path), { recursive: true });
  return {
    write(record) {
      const line = JSON.stringify(record);
      out(line);
      if (path) appendFileSync(path, `${line}\n`);
    },
  };
}
