import { appendFileSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { redact } from "./cards";

/** Repo-root logs/ folder (git-ignored). Override with AGENT_LOG_DIR; disable with AGENT_LOG=0. */
const logRoot = () => resolve(process.env.AGENT_LOG_DIR ?? join(import.meta.dirname, "../../logs"));

export interface StepLogger {
  log(event: Record<string, unknown>): void;
  readonly path: string | null;
}

/** Trims long strings so a log line stays readable ("kết quả rút gọn"). */
export function shorten(value: unknown, max = 400): string {
  // Redact before cutting, or a card number split at the cut would slip through.
  const text = redact(typeof value === "string" ? value : JSON.stringify(value));
  return text.length > max ? `${text.slice(0, max)}… (+${text.length - max} chars)` : text;
}

/**
 * Appends one JSON object per line to logs/<agent>/<conversation>.jsonl.
 * Synchronous on purpose: a turn makes a handful of writes and ordering must be exact.
 */
export function createStepLogger(agent: string, conversationId: string): StepLogger {
  if (process.env.AGENT_LOG === "0") return { log: () => undefined, path: null };
  const dir = join(logRoot(), agent);
  mkdirSync(dir, { recursive: true });
  const path = join(dir, `${conversationId.replace(/[^\w.-]+/g, "_")}.jsonl`);
  return {
    path,
    log(event) {
      // Redact string values only: running the pattern over the serialised line would also
      // hit long digit runs in numbers (a cost of 0.0123456789012345) and corrupt the JSON.
      const line = JSON.stringify({ at: new Date().toISOString(), ...event }, (_key, value) =>
        typeof value === "string" ? redact(value) : value,
      );
      appendFileSync(path, `${line}\n`);
    },
  };
}
