import type { MenuItem } from "../../eval-kit/src/backend/restaurant-types";

/**
 * Menu text for the model. Pure functions over menu data, shared by the in-process tools and
 * the stdio MCP server (mcp/menu-server.ts).
 *
 * The backend returns full JSON objects: `getMenu()` is about 4,800 characters, and a search
 * for "pho" returns five items, three of them because "pho" is inside "đậu phộng". Here each
 * item is one line with only what an order needs: the id to order with, sizes and prices,
 * options, allergens, and whether it is sold out.
 */

/** 55000 → "55.000đ", the way prices are written in Vietnam. */
export const vnd = (amount: number) => `${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}đ`;

/** Lower case, no accents, đ → d, punctuation → spaces: "Phở bò!" → "pho bo". */
export function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/đ/gi, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const CATEGORY_NAMES: Record<string, string> = {
  "mon-chinh": "Món chính",
  "mon-them": "Món thêm",
  "do-uong": "Đồ uống",
  "trang-mieng": "Tráng miệng",
};

/** `pho-bo · Phở bò tái · M 55.000đ / L 65.000đ · tuỳ chọn: … · dị ứng: cá / nước mắm`, then the description on its own line. */
export function itemLine(item: MenuItem, allergenNames: Record<string, string> = {}): string {
  const parts = [item.id, item.name];
  if (item.sizes?.length) parts.push(item.sizes.map((s) => `${s.id} (${s.name}) ${vnd(s.price)}`).join(" / "));
  else if (item.price !== undefined) parts.push(vnd(item.price));
  if (item.options.length) parts.push(`tuỳ chọn: ${item.options.map((o) => `${o.id} (${o.name}, +${vnd(o.price)})`).join(", ")}`);
  // Always stated, even when empty: a missing field reads as "unknown", and in v5's first
  // full run the agent refused to tell an allergic customer that a dessert had no peanuts.
  parts.push(`dị ứng: ${item.allergens.length ? item.allergens.map((a) => allergenNames[a] ?? a).join(", ") : "không có"}`);
  if (!item.available) parts.push("HẾT MÓN");
  const line = parts.join(" · ");
  // The description is the only ingredient list there is ("đậu xanh, đậu đỏ, nước cốt dừa").
  return item.description ? `${line}\n  ${item.description}` : line;
}

/** The menu grouped by category, one line per item. */
export function menuText(items: MenuItem[], allergenNames: Record<string, string> = {}): string {
  if (!items.length) return "Không có món nào trong nhóm này.";
  const groups = new Map<string, MenuItem[]>();
  for (const item of items) groups.set(item.category, [...(groups.get(item.category) ?? []), item]);
  return [...groups]
    .map(([category, list]) => `${CATEGORY_NAMES[category] ?? category} (${category}):\n${list.map((i) => `- ${itemLine(i, allergenNames)}`).join("\n")}`)
    .join("\n");
}

const wholeWords = (haystack: string, needle: string) => ` ${haystack} `.includes(` ${needle} `);

/**
 * Words that say how much or how politely, not which dish. Without this, "tô phở" ties beef
 * pho, chicken pho and "sinh tố bơ" (normalized "sinh to bo"), all on one word each.
 */
const FILLER = new Set(
  "to ly phan dia chen cai suat mot hai cho minh em anh chi a ah nha nhe nhen voi va giup dum lon vua nho size the a an one two some please of and with large small medium big regular m l s xl bowl bowls cup cups glass glasses plate plates portion portions serving servings".split(" "),
);

export interface DishSearch {
  /** Every word of the query is in the dish's name or aliases, or the query contains exactly one dish's full menu name. One match = that dish. */
  matches: MenuItem[];
  /** With a full name found inside a longer query ("Trà đá ít đá"), the rest of it ("ít đá"), for the note. */
  extra?: string;
  /** No name matches, but these descriptions contain the words as a phrase ("nước cốt dừa" → chè ba màu). */
  described: MenuItem[];
  /** Some words, not all, are in these names: offered to the customer, never chosen for them. */
  similar: MenuItem[];
}

/**
 * Finds the dishes a customer means. Words are compared whole ("pho" never matches "phong"),
 * and filler words ("tô", "ly", "large") are ignored. Only a dish whose name or aliases contain
 * every word counts as a match: in an earlier version the best partial score won, and "bánh mì"
 * silently became Mì Quảng and "cà phê đen" became iced milk coffee.
 */
export function findDishes(menu: MenuItem[], query: string): DishSearch {
  const q = normalize(query);
  if (!q) return { matches: [], described: [], similar: [] };
  const all = [...new Set(q.split(" "))];
  const meaningful = all.filter((w) => !FILLER.has(w) && !QUANTITY.test(w));
  const words = meaningful.length ? meaningful : all;
  const hits = (text: string) => words.filter((w) => wholeWords(text, w)).length;
  const nameText = (item: MenuItem) => normalize([item.name, ...item.aliases].join(" | "));
  const names = menu.map((item) => ({ item, hits: hits(nameText(item)) }));
  let matches = names.filter((n) => n.hits === words.length).map((n) => n.item);
  // English plurals: "iced teas", "orange juices".
  if (!matches.length) {
    const singular = words.map((w) => (w.length > 3 && w.endsWith("s") ? w.slice(0, -1) : w));
    matches = menu.filter((item) => singular.every((w) => wholeWords(nameText(item), w)));
  }
  if (!matches.length) {
    const named = withNameInside(menu, query);
    if (named) return { matches: [named.item], extra: named.extra, described: [], similar: [] };
  }
  // A phrase, not scattered words: "bánh mì" is not Mì Quảng because its description says
  // "bánh tráng mè" somewhere.
  const described = matches.length ? [] : menu.filter((item) => wholeWords(normalize(item.description), words.join(" ")));
  const similar =
    matches.length || described.length
      ? []
      : names
          .filter((n) => n.hits > 0)
          .sort((a, b) => b.hits - a.hits)
          .slice(0, 3)
          .map((n) => n.item);
  return { matches, described, similar };
}

/** "x2", "2x", "3": how many, not which. */
const QUANTITY = /^x?\d+x?$/;
/** Number words that may precede a dish ("ba phở bò tái"); "ba" also belongs to "chè ba màu", so only dropped from leftovers. */
const NUMBER_WORDS = new Set("mot hai ba bon nam sau bay tam chin muoi".split(" "));

/**
 * Lowercase without accents, character for character (unlike normalize, which trims and
 * collapses), so a phrase found here can be cut from the original text at the same place.
 */
const fold = (text: string) =>
  [...text]
    .map((c) => {
      const base = c.normalize("NFD").replace(/\p{Diacritic}/gu, "").replace(/đ/gi, "d").toLowerCase();
      return /^[a-z0-9]$/.test(base) ? base : " ";
    })
    .join("");

/**
 * Exactly one dish whose full menu name appears as a phrase inside the query, and what is left
 * of the query once it is cut out, kept in the customer's own spelling ("Trà đá ít đá" → trà đá
 * + "ít đá"). Full names only: an alias inside a longer name may be a dish the menu does not
 * have ("phở bò chín" contains the alias "phở bò", but the menu's is phở bò tái). Leftovers that
 * are only quantities or filler are dropped.
 */
function withNameInside(menu: MenuItem[], text: string): { item: MenuItem; extra?: string } | undefined {
  const query = text.normalize("NFC");
  const folded = fold(query);
  const found: { item: MenuItem; start: number; end: number }[] = [];
  for (const item of menu) {
    const m = new RegExp(`(^|[^a-z0-9])(${normalize(item.name).replace(/ /g, "[^a-z0-9]+")})(?=[^a-z0-9]|$)`).exec(folded);
    if (m) {
      const start = m.index + m[1].length;
      found.push({ item, start, end: start + m[2].length });
    }
  }
  const dishes = new Set(found.map((f) => f.item.id));
  if (dishes.size !== 1) return undefined;
  const [hit] = found;
  const rest = `${query.slice(0, hit.start)} ${query.slice(hit.end)}`.replace(/\s+/g, " ").replace(/^[\s,;.-]+|[\s,;.-]+$/g, "");
  const meaningful = normalize(rest)
    .split(" ")
    .filter((w) => w && !FILLER.has(w) && !QUANTITY.test(w) && !NUMBER_WORDS.has(w));
  return { item: hit.item, extra: meaningful.length ? rest : undefined };
}

/** The dishes a name could mean: its matches, or failing that the dishes whose description fits. */
export function rankMenu(menu: MenuItem[], query: string): MenuItem[] {
  const { matches, described } = findDishes(menu, query);
  return matches.length ? matches : described;
}

const listed = (items: MenuItem[]) => items.map((m) => `${m.name} (${m.id})`).join(", ");

/** Up to four dishes still available in the same category, to offer instead of a sold-out one. */
export function alternatives(item: MenuItem, menu: MenuItem[]): string {
  const others = menu.filter((m) => m.category === item.category && m.available && m.id !== item.id).slice(0, 4);
  return others.length ? `Món cùng nhóm đang còn: ${listed(others)}.` : "";
}

/**
 * search_menu output for one dish name: the matches with descriptions, a nudge to ask when
 * several fit, alternatives when every match is sold out (so the agent can offer them without
 * another call to get_menu), and near names labelled as such when nothing matches.
 */
export function searchText(menu: MenuItem[], query: string, allergenNames: Record<string, string> = {}): string {
  const { matches, described, similar } = findDishes(menu, query);
  const found = matches.length ? matches : described;
  if (!found.length) {
    return similar.length
      ? `"${query}": quán không có món đúng tên này. Tên gần giống: ${listed(similar)} → hỏi khách có phải món đó không, đừng tự thay.`
      : `"${query}": không có món này, quán không bán.`;
  }
  const lines = found.map((i) => `- ${itemLine(i, allergenNames)}`).join("\n");
  const soldOut = found.every((i) => !i.available) ? `\n${alternatives(found[0], menu)}` : "";
  const heading = matches.length ? `"${query}"` : `"${query}" (không phải tên món; có trong mô tả)`;
  if (found.length === 1) return `${heading}:\n${lines}${soldOut}`;
  return `${heading} khớp ${found.length} món:\n${lines}${soldOut}\nKhách chưa nói rõ món nào thì hỏi lại, không tự chọn.`;
}
