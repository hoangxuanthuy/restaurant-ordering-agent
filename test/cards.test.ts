import assert from "node:assert/strict";
import { test } from "node:test";
import { findCardNumbers, maskCards } from "../src/shared/cards";

const VISA = "4111 1111 1111 1111";
const masked = (text: string) => maskCards(text, (last4) => `[****${last4}]`);

test("cards: found in every common spacing", () => {
  const cards = [
    "4111111111111111",
    VISA,
    "4111-1111-1111-1111",
    "4111.1111.1111.1111",
    "4111  1111 1111 1111",
    "4111/1111/1111/1111",
    "4111,1111,1111,1111",
    "4111_1111_1111_1111",
    "4111\u00a01111\u00a01111\u00a01111", // no-break spaces
    "41111111 11111111",
    "378282246310005",
    "3782 822463 10005",
    "9704000000000018",
    "4111 1111 1111 1112", // one digit typed wrong: still masked
  ];
  for (const card of cards) assert.equal(findCardNumbers(`thẻ ${card} nhé`).length, 1, card);
  assert.equal(masked("thẻ ４１１１ １１１１ １１１１ １１１１"), "thẻ [****1111]", "full-width digits");
});

test("cards: phones, bank accounts, order ids, prices and random digits are not cards", () => {
  const notCards = [
    "0901234567",
    "0901234567 0912345678",
    "BNM-1001",
    "tổng 1.250.000đ",
    "1234 5678 9012 3456",
    "STK 0071000123456",
    "0000000000000",
    "giao lúc 12/12, gọi 0901234567",
  ];
  for (const text of notCards) assert.equal(masked(text), text, text);
});

test("cards: the expiry date and security code go with the number", () => {
  assert.equal(masked(`số ${VISA}, hết hạn 12/28, cvv 123`), "số [****1111], hết hạn […], […]");
});
