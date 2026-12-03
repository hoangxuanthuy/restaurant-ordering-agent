import assert from "node:assert/strict";
import { readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { redact } from "../src/shared/cards";
import { createStepLogger, shorten } from "../src/shared/step-logger";

test("redact masks card numbers in any common spacing, keeping the last four digits", () => {
  for (const card of ["4111111111111111", "4111 1111 1111 1111", "4111-1111-1111-1111", "4111.1111.1111.1111", "378282246310005", "3782 822463 10005"]) {
    const out = redact(`Số thẻ:\n${card}\tnhé`);
    assert.doesNotMatch(out, /\d{5,}|\d{4}[ -]\d{4}[ -]\d{4}/, card);
    assert.match(out, /\[card \*\*\*\*\d{4}\]/);
  }
});

test("redact leaves phone numbers, prices and order ids alone", () => {
  const text = "Lan 0901234567 146000, tổng 146.000đ, SĐT 0912 345 678, đơn BNM-1001, lúc 2026-12-02T11:30:00+07:00";
  assert.equal(redact(text), text);
});

test("shorten redacts before cutting, so a card split at the cut is still masked", () => {
  const out = shorten(`${"x".repeat(390)} 4111 1111 1111 1111`, 400);
  assert.doesNotMatch(out, /4111 1111/);
});

test("shorten keeps short values and marks cut ones", () => {
  assert.equal(shorten("abc"), "abc");
  assert.match(shorten("x".repeat(500), 10), /^x{10}… \(\+490 chars\)$/);
});

test("the logger writes redacted JSONL and can be switched off", () => {
  const dir = join(tmpdir(), `step-logger-${process.pid}`);
  process.env.AGENT_LOG_DIR = dir;
  try {
    const logger = createStepLogger("t", "S25#1");
    logger.log({ step: "customer", text: "thẻ 4111 1111 1111 1111", nested: { note: "4111111111111111" } });
    logger.log({ step: "result", costUsd: 0.012345678901234567, tokens: 1234567890123456 });
    const [first, second] = readFileSync(logger.path!, "utf8").trim().split("\n").map((l) => JSON.parse(l));
    assert.equal(first.text, "thẻ [card ****1111]");
    assert.equal(first.nested.note, "[card ****1111]");
    // Numbers are not text a customer typed: they must survive as valid JSON numbers.
    assert.equal(second.costUsd, 0.012345678901234567);
    assert.equal(second.tokens, 1234567890123456);
    process.env.AGENT_LOG = "0";
    assert.equal(createStepLogger("t", "off").path, null);
  } finally {
    delete process.env.AGENT_LOG;
    delete process.env.AGENT_LOG_DIR;
    rmSync(dir, { recursive: true, force: true });
  }
});
