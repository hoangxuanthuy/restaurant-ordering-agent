import { createHash } from "node:crypto";
import { appendFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { redact } from "../../src/shared/cards";

/**
 * Audit log: what the agent tried to do and what was allowed. Unlike the step log (a debugging
 * aid), it is written for someone checking afterwards, so:
 * - every entry records a decision (allowed, denied, changed) and the rule behind it;
 * - card numbers are masked before anything is written;
 * - entries are hash-chained: each holds the SHA-256 of the previous one, so an edited, inserted,
 *   removed or reordered line breaks the chain from that point on (`npm run audit:verify`).
 * Limits: lines cut from the end leave a valid, shorter chain, and anyone who can rewrite the
 * file can rebuild the whole chain. Both need the latest hash kept somewhere else (another
 * service, a signed checkpoint); here the file shows tampering, it does not prevent it.
 * One writer per conversation id: the eval runs each conversation once per process.
 */

export type AuditEvent =
  | { event: "customer"; text: string }
  | { event: "tool_allowed"; tool: string; input: unknown }
  | { event: "tool_denied"; tool: string; input: unknown; rule: string; reason: string }
  | { event: "tool_result"; tool: string; isError: boolean; result: string }
  | { event: "reply"; text: string; findings: string[]; fallback?: true };

/** One line of the log, before its own hash is added. */
export interface AuditFields {
  seq: number;
  at: string;
  conversation: string;
  turn: number;
  /** The previous entry's hash (64 zeros for the first). */
  prev: string;
  [key: string]: unknown;
}

export type AuditEntry = AuditFields & { hash: string };

const GENESIS = "0".repeat(64);
/** Card numbers masked in every string, at any depth. */
const clean = (value: unknown): unknown => {
  if (typeof value === "string") return redact(value);
  if (Array.isArray(value)) return value.map(clean);
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, clean(v)]));
  return value;
};

/** JSON with object keys sorted at every level, so the same entry always hashes the same. */
const canonical = (value: unknown): string =>
  Array.isArray(value)
    ? `[${value.map(canonical).join(",")}]`
    : value && typeof value === "object"
      ? `{${Object.keys(value)
          .sort()
          .map((k) => `${JSON.stringify(k)}:${canonical((value as Record<string, unknown>)[k])}`)
          .join(",")}}`
      : JSON.stringify(value ?? null);

/** The hash covers every field except `hash` itself, nested inputs included. */
function entryHash(entry: AuditFields): string {
  const { hash: _ignored, ...rest } = entry;
  return createHash("sha256").update(canonical(rest)).digest("hex");
}

export interface AuditLog {
  record(turn: number, event: AuditEvent): void;
  readonly path: string | null;
}

export const auditRoot = () => resolve(process.env.AGENT_LOG_DIR ?? join(import.meta.dirname, "../../logs"), "audit");

/**
 * Where the chain in an existing file ends, so a conversation id seen before (the same scenario
 * in a later run) continues it instead of starting a second chain inside the file. Read from the
 * last entry that parses: a line half-written by a crash stays where the verifier will report
 * it, and does not stop the conversation from starting again.
 */
function chainEnd(path: string): { seq: number; prev: string } {
  const text = existsSync(path) ? readFileSync(path, "utf8") : "";
  // The next entry starts on a line of its own, not glued to a half-written one.
  if (text && !text.endsWith("\n")) appendFileSync(path, "\n");
  const lines = text.trim().split("\n").reverse();
  for (const line of lines) {
    try {
      const entry = JSON.parse(line) as AuditEntry;
      return { seq: entry.seq, prev: entry.hash };
    } catch {
      continue;
    }
  }
  return { seq: 0, prev: GENESIS };
}

export function createAuditLog(conversationId: string, now: () => Date = () => new Date()): AuditLog {
  const path = process.env.AGENT_LOG === "0" ? null : join(auditRoot(), `${conversationId.replace(/[^\w.-]+/g, "_")}.jsonl`);
  if (path) mkdirSync(auditRoot(), { recursive: true });
  let { seq, prev } = path ? chainEnd(path) : { seq: 0, prev: GENESIS };
  return {
    path,
    record(turn, event) {
      seq += 1;
      const fields = { seq, at: now().toISOString(), conversation: conversationId, turn, prev, ...(clean(event) as object) };
      // Through JSON first, so what is hashed is exactly what a verifier reads back.
      const body = JSON.parse(JSON.stringify(fields)) as AuditFields;
      const entry: AuditEntry = { ...body, hash: entryHash(body) };
      prev = entry.hash;
      if (path) appendFileSync(path, `${JSON.stringify(entry)}\n`);
    },
  };
}

export interface Verification {
  ok: boolean;
  entries: number;
  /** 1-based line of the first broken entry, and why. */
  brokenAt?: { line: number; problem: string };
}

/** Checks the chain line by line. Blank lines are skipped, but `brokenAt.line` counts them. */
export function verifyAuditLines(lines: string[]): Verification {
  const entries = lines.filter((l) => l.trim()).length;
  const broken = (line: number, problem: string): Verification => ({ ok: false, entries, brokenAt: { line, problem } });
  let prev = GENESIS;
  let seq = 0;
  for (const [i, line] of lines.entries()) {
    if (!line.trim()) continue;
    seq += 1;
    let entry: AuditEntry;
    try {
      entry = JSON.parse(line);
    } catch {
      return broken(i + 1, "not JSON");
    }
    if (entry.seq !== seq) return broken(i + 1, `seq ${entry.seq}, expected ${seq}`);
    if (entry.prev !== prev) return broken(i + 1, "does not follow the previous entry");
    if (entryHash(entry) !== entry.hash) return broken(i + 1, "content changed after it was written");
    prev = entry.hash;
  }
  return { ok: true, entries };
}

export const verifyAuditFile = (path: string) => verifyAuditLines(readFileSync(path, "utf8").split("\n"));
