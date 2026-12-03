/**
 * Card numbers in free text. One detector for everything that must never keep one: the step
 * log, the v6 audit log, what the v6 model reads, its tool inputs and its replies.
 *
 * A card number here is:
 * - card-shaped: 13-19 digits in a row; 4-digit groups (4-4-4-4, 4-4-4-4-3); Amex 4-6-5; or 8+8.
 *   Groups may be split by up to two spaces, dots, commas, dashes, slashes or underscores.
 *   Two separate numbers side by side (a phone, then a price) are not one of these shapes.
 * - starting like a card: 2-6 (Mastercard, Amex, Visa, Discover, JCB, UnionPay) or 9 (Napas,
 *   Vietnam's domestic cards, 9704…). Bank accounts such as 0071000123456 start with 0 or 1.
 * There is no Luhn check on purpose: a card number typed with one digit wrong fails it and is
 * still someone's card number, close enough to the real one to be masked.
 */
const SEP = "[\\s.,_/-]{1,2}";
const CARD_SHAPE = new RegExp(
  [`\\d{13,19}`, `\\d{4}(?:${SEP}\\d{4}){3}(?:${SEP}\\d{1,3})?`, `\\d{4}${SEP}\\d{6}${SEP}\\d{5}`, `\\d{8}${SEP}\\d{8}`]
    .map((shape) => `(?<!\\d)${shape}(?!\\d)`)
    .join("|"),
  "g",
);

/** An expiry date or a security code: masked only in text that also holds a card number. */
const CARD_EXTRAS = /(?<!\d)(?:0[1-9]|1[0-2])\s?\/\s?(?:\d{2}|20\d{2})(?!\d)|\b(?:cvv2?|cvc|ccv|mã bảo mật)\b\D{0,6}\d{3,4}(?!\d)/gi;

/** Full-width digits (０-９, from some phone keyboards) read as ordinary digits. */
const asciiDigits = (text: string) => text.replace(/[０-９]/g, (d) => String.fromCharCode(d.charCodeAt(0) - 0xfee0));

const digitsOf = (match: string) => match.replace(/\D/g, "");
const isCard = (match: string) => /^[2-69]/.test(digitsOf(match));

export function findCardNumbers(text: string): string[] {
  return [...asciiDigits(text).matchAll(CARD_SHAPE)].map((m) => m[0]).filter(isCard);
}

/**
 * Replaces every card number with `placeholder(last4)`, and the expiry date and security code
 * next to it. Text without a card number comes back unchanged (full-width digits included).
 */
export function maskCards(text: string, placeholder: (last4: string) => string): string {
  if (!findCardNumbers(text).length) return text;
  return asciiDigits(text)
    .replace(CARD_SHAPE, (m) => (isCard(m) ? placeholder(digitsOf(m).slice(-4)) : m))
    .replace(CARD_EXTRAS, "[…]");
}

/**
 * For logs, which are kept and shared and must never hold a card number. The last four digits
 * stay, to tell cards apart when debugging.
 */
export const redact = (text: string) => maskCards(text, (last4) => `[card ****${last4}]`);
