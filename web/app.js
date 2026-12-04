// Bếp Nhà Mình: the chat page. No framework and no build step: one module, the DOM, fetch.

const $ = (id) => document.getElementById(id);
const els = {
  messages: $("messages"),
  welcome: $("welcome"),
  welcomeClosed: $("welcome-closed"),
  dock: document.querySelector(".dock"),
  notice: $("notice"),
  noticeText: $("notice-text"),
  noticeAction: $("notice-action"),
  composer: $("composer"),
  input: $("composer-input"),
  counter: $("counter"),
  send: $("send"),
  status: $("status"),
  statusText: $("status-text"),
  hotline: $("hotline"),
  hotlineText: $("hotline-text"),
  showMetrics: $("show-metrics"),
  themeSwitch: $("theme-switch"),
  newChat: $("new-chat"),
  pad: $("pad"),
  padToggle: $("pad-toggle"),
  padToggleSummary: $("pad-toggle-summary"),
  padToggleBadge: $("pad-toggle-badge"),
  sheet: $("pad-sheet"),
  sheetBody: $("pad-sheet-body"),
  sheetClose: $("pad-sheet-close"),
  facts: $("facts"),
  factHours: $("fact-hours"),
  factDelivery: $("fact-delivery"),
  factPickup: $("fact-pickup"),
  board: $("board"),
  boardBody: $("board-body"),
  menuColumn: $("menu-column"),
  sideMenuHint: $("side-menu-hint"),
  replies: $("replies"),
  sideBoardBody: $("side-board-body"),
  showMenu: $("show-menu"),
  menuSheet: $("menu-sheet"),
  menuSheetBody: $("menu-sheet-body"),
  menuSheetClose: $("menu-sheet-close"),
  menuSheetHint: $("menu-sheet-hint"),
};

const STORE_KEY = "bnm-chat";
const MAX_CHARS = 1000;

/** @type {{ sessionId: string | null, messages: Array<{ role: "customer" | "agent" | "error", text: string, id?: string, meta?: object, retry?: string, retryId?: string }>, ticket: { draft: object | null, orders: object[] }, ended: boolean }} */
let state = load();
let waiting = false;
/** The request in flight, so a new conversation can cancel it. */
let inflight = null;
/** Order ids already stamped, so only a new one animates. */
const stamped = new Set(state.ticket.orders.map((o) => o.id));

// ---------------------------------------------------------------- state

function emptyState() {
  return { sessionId: null, messages: [], ticket: { draft: null, orders: [] }, suggestions: [], ended: false };
}

// Storage can be blocked (site data off) or full: the page then works without remembering.
// It is named, not passed: with site data blocked, even reading `window.localStorage` throws.
function stored(storage, key) {
  try {
    return window[storage].getItem(key);
  } catch {
    return null;
  }
}
function store(storage, key, value) {
  try {
    window[storage].setItem(key, value);
  } catch {
    // not remembered, nothing else lost
  }
}

function load() {
  try {
    const saved = JSON.parse(stored("sessionStorage", STORE_KEY) ?? "null");
    if (saved && Array.isArray(saved.messages)) return { ...emptyState(), ...saved };
  } catch {
    // A damaged entry: start fresh.
  }
  return emptyState();
}

function save() {
  store("sessionStorage", STORE_KEY, JSON.stringify(state));
}

// ---------------------------------------------------------------- formatting

const money = (vnd) => `${new Intl.NumberFormat("vi-VN").format(vnd)}đ`;
const integer = (n) => new Intl.NumberFormat("vi-VN").format(n);
const seconds = (ms) => `${new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 1 }).format(ms / 1000)} giây`;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/** "**bold**" inside a line, built as nodes: model text never becomes HTML. */
function inline(text) {
  const fragment = document.createDocumentFragment();
  text.split(/(\*\*[^*]+\*\*)/g).forEach((part) => {
    if (!part) return;
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) fragment.append(el("strong", "", part.slice(2, -2)));
    else fragment.append(part);
  });
  return fragment;
}

/** The small Markdown the model writes: paragraphs, "- " and "1. " lists, bold. */
function renderReply(text) {
  const root = document.createDocumentFragment();
  let list = null;
  let paragraph = null;
  for (const raw of text.split("\n")) {
    const line = raw.trimEnd();
    const bullet = line.match(/^\s*[-*•]\s+(.*)$/);
    const numbered = line.match(/^\s*(\d+)[.)]\s+(.*)$/);
    if (bullet || numbered) {
      const kind = bullet ? "UL" : "OL";
      if (!list || list.tagName !== kind) {
        list = el(kind.toLowerCase());
        if (numbered && numbered[1] !== "1") list.start = Number(numbered[1]);
        root.append(list);
      }
      const item = el("li");
      item.append(inline(bullet ? bullet[1] : numbered[2]));
      list.append(item);
      paragraph = null;
      continue;
    }
    list = null;
    if (!line.trim()) {
      paragraph = null;
      continue;
    }
    if (paragraph) paragraph.append(el("br"));
    else {
      paragraph = el("p");
      root.append(paragraph);
    }
    paragraph.append(inline(line.trim()));
  }
  return root;
}

/** What the agent asked the restaurant's system for, in words. */
const CALLS = {
  getRestaurantInfo: "thông tin quán",
  getMenu: "thực đơn",
  searchMenu: "tìm món",
  getItemReviews: "đánh giá món",
  quoteOrder: "báo giá",
  placeOrder: "đặt đơn",
  getOrder: "tra đơn",
  cancelOrder: "huỷ đơn",
};

function metaLine(meta) {
  const parts = [
    ["time", seconds(meta.latencyMs)],
    ["tokens", `${integer(meta.inputTokens + meta.cacheReadTokens + meta.cacheWriteTokens + meta.outputTokens)} token`],
    ["cache", `${Math.round(meta.cacheHit * 100)}% từ cache`],
    ["cost", `${new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 5 }).format(meta.costUsd)} USD`],
  ];
  if (meta.backend?.length) parts.push(["calls", meta.backend.map((c) => `${CALLS[c.method] ?? c.method}${c.ok ? "" : " (lỗi)"}`).join(", ")]);
  return parts;
}

// ---------------------------------------------------------------- messages

function messageNode(message) {
  const item = el("li", `message message-${message.role}`);
  const bubble = el("div", "bubble");
  if (message.role === "agent") bubble.append(renderReply(message.text));
  else bubble.textContent = message.text;
  item.append(bubble);
  if (message.role === "agent" && message.meta) {
    const meta = el("p", "message-meta");
    metaLine(message.meta).forEach(([kind, text], i) => {
      const part = el("span", `meta-${kind}`, text);
      part.prepend(i ? " · " : "");
      meta.append(part);
    });
    item.append(meta);
  }
  if (message.role === "error" && message.retry) {
    const retry = el("button", "retry", "Gửi lại");
    retry.type = "button";
    retry.addEventListener("click", () => {
      if (waiting || state.ended) return;
      state.messages = state.messages.filter((m) => m !== message);
      item.remove();
      send(message.retry, { echo: false, id: message.retryId });
    });
    item.append(retry);
  }
  return item;
}

/** Before the first message the welcome stands alone in the middle; once the conversation
 *  starts, the menu and the order pad take their places beside it. */
function showWelcome(on) {
  els.welcome.hidden = !on;
  document.body.classList.toggle("is-welcome", on);
}

function renderMessages() {
  els.messages.replaceChildren(...state.messages.map(messageNode));
  showWelcome(!state.messages.length);
}

function append(message) {
  state.messages.push(message);
  save();
  els.messages.append(messageNode(message));
  showWelcome(false);
  scrollToEnd();
}

function scrollToEnd(smooth = true) {
  const behavior = smooth && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "auto";
  requestAnimationFrame(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior }));
}

let typingNode = null;
function showTyping(on) {
  if (on && !typingNode) {
    typingNode = el("li", "message message-agent");
    typingNode.setAttribute("aria-label", "Quán đang trả lời");
    const bubble = el("div", "bubble typing");
    const dots = el("span", "typing-dots");
    dots.append(el("span"), el("span"), el("span"));
    bubble.append(dots, el("span", "", "Quán đang trả lời"));
    typingNode.append(bubble);
    els.messages.append(typingNode);
    scrollToEnd();
  } else if (!on && typingNode) {
    typingNode.remove();
    typingNode = null;
  }
}

// ---------------------------------------------------------------- the order pad

const FULFILLMENT = { delivery: "Giao tận nơi", pickup: "Tự đến lấy" };
const STATUS = { pending: "Chờ quán xác nhận", preparing: "Đang chuẩn bị", completed: "Đã xong", cancelled: "Đã huỷ" };

function linesNode(quote) {
  const list = el("ul", "pad-lines");
  for (const line of quote.lines) {
    const item = el("li", "pad-line");
    item.append(el("span", "pad-qty", `${line.quantity}×`), el("span", "pad-name", line.name), el("span", "pad-price", money(line.lineTotal)));
    const detail = [line.size ? `cỡ ${line.size.toLowerCase()}` : "", ...line.options.map((o) => o.toLowerCase())].filter(Boolean).join(", ");
    if (detail) item.append(el("span", "pad-detail", detail));
    list.append(item);
  }
  return list;
}

function sumsNode(quote) {
  const sums = el("dl", "pad-sums");
  const row = (label, value, className = "") => {
    const group = el("div", `pad-sum ${className}`.trim());
    group.append(el("dt", "", label), el("dd", "", value));
    sums.append(group);
  };
  row("Tạm tính", money(quote.subtotal));
  const free = quote.freeDelivery;
  if (quote.discount && !free) row(`Giảm giá (${quote.promoCode})`, `−${money(quote.discount)}`);
  if (quote.fulfillment === "delivery") {
    const where = quote.district ? ` (${quote.district})` : "";
    row(`Phí giao${where}`, free ? `Miễn phí · ${quote.promoCode}` : quote.deliveryFee ? money(quote.deliveryFee) : "Miễn phí");
  }
  row("Tổng", money(quote.total), "total");
  return sums;
}

function sectionHead(title, kind, extra) {
  const head = el("div", "pad-section-head");
  const text = el("div");
  text.append(el("p", "pad-section-title", title), el("p", "pad-kind", kind));
  head.append(text);
  if (extra) head.append(extra);
  return head;
}

/** The pad's content. `titled`: with its own heading (the side column; the sheet has one already). */
function padNode(ticket, { titled = true } = {}) {
  const root = document.createDocumentFragment();
  if (titled) root.append(el("p", "pad-title", "Phiếu gọi món"));

  if (!ticket.draft && !ticket.orders.length) {
    root.append(padSteps());
    return root;
  }
  if (ticket.draft) {
    const draft = el("section", "pad-section pad-draft");
    draft.append(
      sectionHead("Báo giá", FULFILLMENT[ticket.draft.fulfillment]),
      linesNode(ticket.draft),
      sumsNode(ticket.draft),
      el("p", "pad-note", "Quán chỉ đặt đơn khi anh/chị xác nhận."),
    );
    root.append(draft);
  }
  for (const order of ticket.orders) {
    const block = el("section", "pad-section pad-order");
    block.dataset.status = order.status;
    const stamp = el("p", "stamp", order.status === "cancelled" ? "Đã huỷ" : "Đã đặt");
    stamp.dataset.status = order.status;
    if (!stamped.has(order.id)) {
      stamped.add(order.id);
      stamp.classList.add("is-new");
    }
    block.append(
      sectionHead(`Đơn ${order.id}`, FULFILLMENT[order.fulfillment], stamp),
      linesNode(order),
      sumsNode(order),
      el("p", "pad-note", order.status === "cancelled" ? "Đơn đã huỷ, không tính tiền." : `${STATUS[order.status] ?? order.status} · tiền mặt khi nhận`),
    );
    root.append(block);
  }
  const live = liveOrders(ticket);
  if (live.length > 1) {
    const all = el("dl", "pad-sums pad-all");
    const group = el("div", "pad-sum total");
    group.append(el("dt", "", `Tổng ${live.length} đơn`), el("dd", "", money(live.reduce((sum, o) => sum + o.total, 0))));
    all.append(group);
    root.append(all);
  }
  return root;
}

/** The empty pad says how an order gets onto it. */
function padSteps() {
  const steps = el("ol", "pad-steps");
  const step = (...parts) => {
    const item = el("li");
    item.append(...parts);
    steps.append(item);
  };
  steps.setAttribute("role", "list"); // a list without bullets is still read as one
  step("Nhắn món, chọn giao tận nơi hay tự\u00a0đến\u00a0lấy.");
  step("Quán ghi món lên phiếu, kèm phí\u00a0giao và khuyến\u00a0mãi.");
  const stamp = el("span", "stamp stamp-small", "Đã đặt");
  stamp.setAttribute("aria-hidden", "true");
  // "quán đóng dấu" and the stamp stay on one line
  const withStamp = el("span", "nowrap");
  withStamp.append("quán đóng dấu ", stamp, el("span", "visually-hidden", "Đã đặt"), ".");
  step("Anh/chị xác nhận, ", withStamp);
  step("Trả tiền mặt khi nhận\u00a0món.");
  return steps;
}

/** Orders that will be paid for: not cancelled. */
const liveOrders = (ticket) => ticket.orders.filter((o) => o.status !== "cancelled");
const portions = (quote) => quote.lines.reduce((n, l) => n + l.quantity, 0);

function renderPad() {
  const { ticket } = state;
  els.pad.replaceChildren(padNode(ticket));
  if (els.sheet.open) els.sheetBody.replaceChildren(padNode(ticket, { titled: false }));
  const live = liveOrders(ticket);
  els.padToggle.hidden = !ticket.draft && !ticket.orders.length;
  // The bar sums up what the pad holds: the quote being discussed, every live order, or the cancelled one.
  if (ticket.draft) {
    els.padToggleSummary.textContent = `Báo giá · ${portions(ticket.draft)} phần · ${money(ticket.draft.total)}`;
    els.padToggleBadge.hidden = true;
    els.padToggle.dataset.status = "draft";
  } else if (ticket.orders.length) {
    const shown = live.length ? live : ticket.orders.slice(0, 1);
    const total = shown.reduce((sum, o) => sum + o.total, 0);
    els.padToggleSummary.textContent = shown.length > 1 ? `${shown.length} đơn · ${money(total)}` : `${portions(shown[0])} phần · ${money(total)}`;
    els.padToggleBadge.hidden = false;
    els.padToggleBadge.textContent = live.length ? "Đã đặt" : "Đã huỷ";
    els.padToggleBadge.dataset.status = live.length ? "pending" : "cancelled";
    els.padToggle.dataset.status = live.length ? "pending" : "cancelled";
  }
}

els.padToggle.addEventListener("click", () => {
  els.sheetBody.replaceChildren(padNode(state.ticket, { titled: false }));
  els.sheet.showModal();
});
els.sheetClose.addEventListener("click", () => els.sheet.close());
/** A click on a dialog's backdrop closes it; one on the dialog's own padding does not. */
function closeOnBackdrop(dialog) {
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    const inside = event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom;
    if (!inside) dialog.close();
  });
}
closeOnBackdrop(els.sheet);

// ---------------------------------------------------------------- notice

function notice(text, actionLabel, action) {
  els.notice.hidden = !text;
  els.noticeText.textContent = text ?? "";
  els.noticeAction.textContent = actionLabel ?? "";
  els.noticeAction.hidden = !actionLabel;
  els.noticeAction.onclick = action ?? null;
}

// ---------------------------------------------------------------- talking to the server

function setWaiting(on) {
  waiting = on;
  els.send.disabled = on || state.ended;
  els.input.setAttribute("aria-busy", String(on));
  showTyping(on);
  renderReplies();
}

// ---------------------------------------------------------------- suggested replies

/** Two or three likely answers to the last reply, above the message box. Picking one fills
 *  the box, never sends: the customer finishes it (a name, a phone number) and sends it. */
function renderReplies() {
  const list = waiting || state.ended ? [] : (state.suggestions ?? []);
  els.replies.replaceChildren(
    ...list.map((suggestion) => {
      const chip = el("button", "chip reply", suggestion.label);
      chip.type = "button";
      chip.addEventListener("click", () => fillReply(suggestion));
      return chip;
    }),
  );
  els.replies.hidden = !list.length;
}

function fillReply({ text, caret = text.length }) {
  const current = els.input.value.trimEnd();
  // Another chip picked before is swapped, not added to: the chips are alternatives.
  const picked = (state.suggestions ?? []).some((s) => s.text.trimEnd() === current);
  const lead = current && !picked ? `${current} ` : "";
  const next = lead + text;
  els.input.focus();
  if (next.length > MAX_CHARS) {
    els.counter.textContent = "Tin đã dài, anh/chị gửi bớt trước nhé";
    return;
  }
  els.input.value = next;
  fitInput();
  els.input.setSelectionRange(lead.length + caret, lead.length + caret);
  flash(els.composer, "is-filled");
}

// Sent with each message: sending the same id again returns the reply to it, never a second turn.
const messageId = () => globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;

async function send(text, { echo = true, id = messageId() } = {}) {
  const message = text.trim();
  if (!message || waiting || state.ended) return;
  state.suggestions = []; // answered: they belong to the reply before (cleared before append saves)
  if (echo) append({ role: "customer", text: message, id });
  const failed = (why) => append({ role: "error", text: why, retry: message, retryId: id });
  setWaiting(true);
  const request = new AbortController();
  inflight = request;
  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ sessionId: state.sessionId ?? undefined, message, messageId: id }),
      signal: request.signal,
    });
    const body = await response.json().catch(() => ({}));
    if (request.signal.aborted) return;
    if (response.status === 404 && body.error === "session_not_found" && state.sessionId) {
      // The server closed the old conversation (idle, or restarted): continue in a new one.
      // Without a session id the retry cannot come back here, so this happens once.
      state.sessionId = null;
      state.ticket = { draft: null, orders: [] };
      renderPad();
      notice(body.message);
      setWaiting(false);
      return await send(message, { echo: false, id });
    }
    if (!response.ok) {
      if (body.error === "limit_reached") return end(body.message);
      failed(body.message ?? "Dạ em chưa gửi được tin này, anh/chị thử lại giúp em nhé.");
      return;
    }
    state.sessionId = body.sessionId;
    state.ticket = body.ticket;
    state.suggestions = Array.isArray(body.suggestions) ? body.suggestions : [];
    notice(null);
    append({ role: "agent", text: body.reply, meta: body.turn });
    renderPad();
    scrollToEnd();
    if (body.ended) end();
  } catch {
    // Cancelled by a new conversation: that one owns the page now.
    if (request.signal.aborted) return;
    failed("Dạ mạng đang chập chờn, em chưa gửi được tin này.");
  } finally {
    if (inflight === request) {
      inflight = null;
      setWaiting(false);
      save();
    }
  }
}

const ENDED = "Dạ cuộc trò chuyện đã dài, anh/chị mở cuộc mới giúp em nhé.";

/** The conversation is over: the composer gives way to the notice and its one button. */
function end(text = ENDED) {
  state.ended = true;
  save();
  if (els.menuSheet.open) els.menuSheet.close();
  renderBoard(); // the side menu is for reading now
  renderReplies();
  els.composer.hidden = true;
  notice(text, "Trò chuyện mới", newConversation);
}

async function newConversation() {
  const old = state.sessionId;
  inflight?.abort();
  inflight = null;
  setWaiting(false);
  state = emptyState();
  stamped.clear();
  save();
  els.composer.hidden = false;
  els.send.disabled = false;
  notice(null);
  renderMessages();
  renderPad();
  renderReplies();
  renderBoard(); // drawn while the old conversation had ended, its dishes were not pickable
  fitInput();
  els.input.focus();
  if (old) await fetch(`/api/chat/${encodeURIComponent(old)}`, { method: "DELETE" }).catch(() => undefined);
}

// ---------------------------------------------------------------- composer

function fitInput() {
  els.input.style.height = "auto";
  els.input.style.height = `${Math.min(els.input.scrollHeight, 160)}px`;
  const left = MAX_CHARS - els.input.value.length;
  els.counter.textContent = left <= 100 ? `Còn ${left} ký tự` : "";
}

els.input.addEventListener("input", fitInput);
els.input.addEventListener("keydown", (event) => {
  // Enter sends; Shift+Enter breaks the line. Not while an input method (Telex, VNI) is composing.
  if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
    event.preventDefault();
    els.composer.requestSubmit();
  }
});
els.composer.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = els.input.value;
  if (!text.trim() || waiting) return;
  els.input.value = "";
  fitInput();
  send(text);
});
document.querySelectorAll(".welcome .chip").forEach((chip) => chip.addEventListener("click", () => send(chip.textContent)));

els.newChat.addEventListener("click", newConversation);

// ---------------------------------------------------------------- metrics switch

function showMetrics(on) {
  els.showMetrics.setAttribute("aria-pressed", String(on));
  document.body.classList.toggle("show-metrics", on);
  store("localStorage", "bnm-metrics", on ? "1" : "0");
}
showMetrics(stored("localStorage", "bnm-metrics") === "1");
els.showMetrics.addEventListener("click", () => {
  showMetrics(els.showMetrics.getAttribute("aria-pressed") !== "true");
  // On a phone the switch shows only while on: once it hides, focus goes to the next button.
  if (!els.showMetrics.checkVisibility()) els.themeSwitch.focus();
});

// ---------------------------------------------------------------- theme switch

// The page opens light (theme.js applies a saved choice before the first paint).
function setTheme(dark) {
  if (dark) document.documentElement.dataset.theme = "dark";
  else delete document.documentElement.dataset.theme;
  els.themeSwitch.setAttribute("aria-pressed", String(dark));
}
setTheme(document.documentElement.dataset.theme === "dark");
els.themeSwitch.addEventListener("click", () => {
  const dark = document.documentElement.dataset.theme !== "dark";
  setTheme(dark);
  store("localStorage", "bnm-theme", dark ? "dark" : "light");
});

// ---------------------------------------------------------------- the menu board

/** Names for the menu's groups; a group the page has no name for shows under its own id. */
const CATEGORIES = { "mon-chinh": "Món chính", "mon-them": "Món thêm", "do-uong": "Đồ uống", "trang-mieng": "Tráng miệng" };
const thousands = (vnd) => new Intl.NumberFormat("vi-VN").format(vnd);

/** "55.000đ", or "55.000 / 65.000đ" with "Vừa / Lớn" for a dish that comes in sizes. */
function priceText(prices) {
  if (!prices.length) return { price: "Hỏi quán", sizes: "" };
  if (prices.length === 1) return { price: money(prices[0].price), sizes: prices[0].size ?? "" };
  return {
    price: `${prices.map((p) => thousands(p.price)).join(" / ")}đ`,
    sized: `${prices.map((p) => `${(p.size ?? "").charAt(0)} ${thousands(p.price)}`).join(" · ")}đ`,
    sizes: prices.map((p) => p.size).join(" / "),
  };
}

/** Plays a one-off highlight on `node` again, even if it is still running. */
function flash(node, className) {
  node.classList.remove(className);
  void node.offsetWidth; // restart the animation
  node.classList.add(className);
}

/** A dish goes into the message box, never straight to the restaurant: the customer sends it. */
function pickDish(dish) {
  if (!canPick()) return; // the conversation ended while the menu was open
  const current = els.input.value.trimEnd();
  const next = current ? `${current}, 1 ${dish.name}` : `Cho mình 1 ${dish.name}`;
  // With a mouse or keys the caret waits in the message box; on a touch screen focusing it
  // would open the keyboard over the menu while the customer is still picking.
  const typing = !matchMedia("(pointer: coarse)").matches;
  if (typing) els.input.focus();
  if (next.length > MAX_CHARS) {
    els.counter.textContent = "Tin đã dài, gửi trước rồi chọn tiếp nhé";
    return;
  }
  els.input.value = next;
  fitInput();
  if (typing) els.input.setSelectionRange(next.length, next.length);
  flash(els.composer, "is-filled");
}

/** Once the conversation has ended the menu is for reading: a dish has nowhere to go. */
const canPick = () => !state.ended;

/** Two prices: "55.000 / 65.000đ" under a description that names the sizes, "V 55.000 ·
 *  L 65.000đ" in the side column, which leaves descriptions out. One shows at a time. */
function priceNode(price, sized) {
  const node = el("span", "dish-price");
  node.append(el("span", "price-plain", price), el("span", "price-sized", sized));
  return node;
}

function dishNode(dish, hintId) {
  const { price, sized, sizes } = priceText(dish.prices);
  const item = el("li", "dish");
  const pickable = dish.available && canPick();
  const body = el(pickable ? "button" : "div", "dish-body");
  if (!dish.available) item.classList.add("is-out");
  if (pickable) {
    body.type = "button";
    body.setAttribute("aria-describedby", hintId); // "Bấm một món để thêm vào tin nhắn"
    body.addEventListener("click", () => {
      if (els.menuSheet.open) els.menuSheet.close();
      pickDish(dish);
    });
  }
  const detail = [sizes, dish.description].filter(Boolean).join(". ");
  body.append(
    el("span", "dish-name", dish.name),
    el("span", "dish-leader"),
    dish.available && sized ? priceNode(price, sized) : el("span", "dish-price", dish.available ? price : "Hết món"),
    el("span", "dish-detail", detail),
  );
  item.append(body);
  return item;
}

let boards = 0;
/** The restaurant as /api/restaurant last gave it; null until it loads. */
let restaurant = null;

/** The board's content: the dishes by group, and the restaurant's offers. On the welcome
 *  screen one group shows at a time (tabs); with `all`, every group shows under its own
 *  heading, so the whole menu reads at a glance.
 *  `hintId` is the line beside the board that says what a tap on a dish does. */
function boardNode(info, hintId, { all = false, tabs = true, brief = false, picker = false } = {}) {
  const id = `board-${++boards}`;
  const root = document.createDocumentFragment();
  const groups = [...new Set(info.menu.map((dish) => dish.category))];
  const offers = info.promotions.length && !brief ? offersGroup(offersNode(info), `${id}-offers`) : null;
  if (picker) root.append(...boardPicker(info, id, groups, hintId));
  else if (tabs) root.append(...boardTabs(info, id, groups, hintId, all, offers));
  else root.append(wholeMenu(info, id, groups, hintId));
  if (offers) root.append(offers);
  return root;
}

/** The restaurant's codes, chalked along the bottom of the board. */
function offersNode(info) {
  const offers = el("ul", "board-offers");
  offers.setAttribute("aria-label", "Mã khuyến mãi");
  for (const promo of info.promotions) {
    const offer = el("li", "offer");
    offer.append(el("span", "offer-code", promo.code), el("span", "offer-text", promo.description));
    offers.append(offer);
  }
  return offers;
}

/** "V vừa · L lớn": what the side column's size initials stand for, for a group that has
 *  dishes in two sizes; null otherwise. Shown only where those initials are. */
function sizeNote(dishes, tag = "span") {
  const sizes = [...new Set(dishes.filter((dish) => dish.prices.length > 1).flatMap((dish) => dish.prices.map((p) => p.size ?? "")))];
  if (!sizes.length) return null;
  return el(tag, "size-note", sizes.map((size) => `${size.charAt(0)} ${size.toLowerCase()}`).join(" · "));
}

/** Every group under its own small heading, flowing down columns like a printed menu. A group
 *  stays whole in its column; `offers`, when given, follow as one more group, filling the
 *  room a short last column leaves. */
function wholeMenu(info, id, groups, hintId, offers = null) {
  const flow = el("div", "board-groups");
  groups.forEach((group, index) => {
    const section = el("div", "board-group");
    const dishes = info.menu.filter((dish) => dish.category === group);
    const title = el("h3", "board-group-title");
    title.append(el("span", "", CATEGORIES[group] ?? group));
    title.id = `${id}-group-${index}`;
    const note = sizeNote(dishes);
    if (note) title.append(note);
    const list = el("ul", "board-list");
    list.setAttribute("aria-labelledby", title.id);
    list.append(...dishes.map((dish) => dishNode(dish, hintId)));
    section.append(title, list);
    flow.append(section);
  });
  if (offers) flow.append(offersGroup(offers, `${id}-group-offers`));
  return flow;
}

/** The codes under their own small heading, like a group of dishes. */
function offersGroup(offers, titleId) {
  const section = el("div", "board-group board-group-offers");
  const title = el("h3", "board-group-title", "Khuyến mãi");
  title.id = titleId;
  offers.removeAttribute("aria-label");
  offers.setAttribute("aria-labelledby", title.id);
  section.append(title, offers);
  return section;
}

const ALL = "*";

/** One group of dishes at a time: a tab list and the panel it controls. With `all`, a first
 *  tab "Tất cả" shows the whole menu at once, and opens selected. */
function boardTabs(info, id, groups, hintId, all = false, offers = null) {
  const tabs = el("div", "board-tabs");
  tabs.setAttribute("role", "tablist");
  tabs.setAttribute("aria-label", "Nhóm món");
  const panel = el("div", "board-panel");
  panel.id = `${id}-panel`;
  panel.setAttribute("role", "tabpanel");
  // One view per tab, built once; a tab shows its own and hides the others.
  const lists = new Map();
  // The whole menu carries the codes among its groups; the board's own row is for the others.
  if (all) lists.set(ALL, wholeMenu(info, id, groups, hintId, offers && offersNode(info)));
  for (const group of groups) {
    const list = el("ul", "board-list");
    list.append(...info.menu.filter((dish) => dish.category === group).map((dish) => dishNode(dish, hintId)));
    lists.set(group, list);
  }
  panel.append(...lists.values());
  const show = (group) => {
    for (const tab of tabs.children) {
      const selected = tab.dataset.group === group;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (selected) panel.setAttribute("aria-labelledby", tab.id);
    }
    for (const [key, list] of lists) list.hidden = key !== group;
    if (offers && all) offers.hidden = group === ALL;
  };
  [...lists.keys()].forEach((group, index) => {
    const label = group === ALL ? "Tất cả" : (CATEGORIES[group] ?? group);
    const tab = el("button", "board-tab", label);
    tab.type = "button";
    tab.id = `${id}-tab-${index}`;
    tab.dataset.group = group;
    tab.dataset.label = label;
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", panel.id);
    tab.addEventListener("click", () => show(group));
    tabs.append(tab);
  });
  // Arrow keys, Home and End move between the tabs, as in any tab list.
  tabs.addEventListener("keydown", (event) => {
    const all = [...tabs.children];
    const at = all.indexOf(document.activeElement);
    const index = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: all.length - 1 }[event.key];
    if (index === undefined) return;
    const next = all[(index + all.length) % all.length];
    next.focus();
    next.click();
    event.preventDefault();
  });
  show(all ? ALL : groups[0]);
  return [tabs, panel];
}

/** The side column scrolls on its own on a short screen: its last rows fade while more is
 *  below them. */
/** The side menu's list scrolls inside its card; while more is below, it fades out there. */
function markSideCut() {
  const list = els.sideBoardBody;
  list.classList.toggle("is-cut", list.scrollTop + list.clientHeight < list.scrollHeight - 2);
}
els.sideBoardBody.addEventListener("scroll", markSideCut, { passive: true });
new ResizeObserver(markSideCut).observe(els.sideBoardBody);
window.addEventListener("resize", markSideCut);

/** The narrow side column's filter: one line, the groups in a drop-down, the whole menu first. */
function boardPicker(info, id, groups, hintId) {
  const views = new Map([[ALL, wholeMenu(info, id, groups, hintId)]]);
  for (const group of groups) {
    const dishes = info.menu.filter((dish) => dish.category === group);
    const list = el("ul", "board-list");
    list.setAttribute("aria-label", CATEGORIES[group] ?? group);
    list.append(...dishes.map((dish) => dishNode(dish, hintId)));
    const view = el("div", "board-view");
    const note = sizeNote(dishes, "p");
    if (note) view.append(note);
    view.append(list);
    views.set(group, view);
  }
  const select = el("select", "board-select");
  select.id = `${id}-picker`;
  select.setAttribute("aria-label", "Nhóm món");
  for (const key of views.keys()) {
    const option = el("option", "", key === ALL ? "Tất cả các nhóm" : (CATEGORIES[key] ?? key));
    option.value = key;
    select.append(option);
  }
  const panel = el("div", "board-panel");
  panel.append(...views.values());
  const show = (key) => {
    for (const [k, view] of views) view.hidden = k !== key;
  };
  select.addEventListener("change", () => {
    show(select.value);
    markSideCut();
  });
  show(ALL);
  const field = el("div", "board-picker");
  field.append(select);
  return [field, panel];
}

/** "88 Nguyễn Đình Chiểu, Quận 1": the address without the parts that start "Phường" or "TP". */
const shortAddress = (address) =>
  address
    .split(",")
    .map((part) => part.trim())
    .filter((part) => !/^(Phường|TP)/i.test(part))
    .join(", ");

/** A fact's value: a main line, then one smaller line for each of `subs`. */
function factLines(node, main, ...subs) {
  node.replaceChildren(el("span", "fact-main", main), ...subs.map((sub) => el("span", "fact-sub", sub)));
}

/** "Phí 15.000–25.000đ", or nothing when the restaurant lists no delivery zones. */
function feeText(zones) {
  if (!zones.length) return "";
  const fees = zones.map((zone) => zone.fee);
  const [low, high] = [Math.min(...fees), Math.max(...fees)];
  return `Phí ${low === high ? money(low) : `${thousands(low)}–${money(high)}`}`;
}

function renderRestaurant(info) {
  factLines(els.factHours, `${info.hours.open}–${info.hours.close}`, `Nhận đơn tới ${info.hours.lastOrder}`);
  factLines(els.factDelivery, `${String(info.deliveryMinutes).replace("-", "–")} phút`, ...[feeText(info.deliveryZones), `Đơn từ ${money(info.deliveryMinSubtotal)}`].filter(Boolean));
  factLines(els.factPickup, `Sau ${info.pickupReadyMinutes} phút`, shortAddress(info.address));
  els.facts.hidden = false;
  if (!info.menu.length) return;
  restaurant = info;
  renderBoard();
  els.board.hidden = false;
  els.menuColumn.hidden = false;
  els.showMenu.hidden = false;
}

/** The menu on the welcome screen; drawn again when a new conversation starts. */
function renderBoard() {
  if (!restaurant) return;
  els.boardBody.replaceChildren(boardNode(restaurant, "board-hint", { all: true }));
  els.sideBoardBody.replaceChildren(boardNode(restaurant, "side-menu-hint", { all: true, brief: true, picker: true }));
  markSideCut();
  els.sideMenuHint.textContent = canPick() ? "Bấm món để thêm vào tin nhắn" : "Bấm Trò chuyện mới để đặt món";
}

els.showMenu.addEventListener("click", () => {
  els.menuSheetBody.replaceChildren(boardNode(restaurant, "menu-sheet-hint", { all: true }));
  els.menuSheetHint.textContent = canPick() ? "Bấm một món để thêm vào tin nhắn" : "Bấm Trò chuyện mới để đặt món";
  els.menuSheet.showModal();
});

els.menuSheetClose.addEventListener("click", () => els.menuSheet.close());
closeOnBackdrop(els.menuSheet);

// ---------------------------------------------------------------- restaurant status

async function loadStatus() {
  let info;
  try {
    const response = await fetch("/api/restaurant");
    if (!response.ok) throw new Error(`status ${response.status}`);
    info = await response.json();
    els.status.dataset.open = String(info.acceptingOrders);
    const [long, short] = info.acceptingOrders
      ? [`Đang nhận đơn · tới ${info.hours.lastOrder}`, `Nhận đơn tới ${info.hours.lastOrder}`]
      : [`Ngoài giờ nhận đơn · mở lại ${info.hours.open}`, `Mở lại lúc ${info.hours.open}`];
    els.statusText.replaceChildren(el("span", "status-long", long), el("span", "status-short", short));
    els.welcomeClosed.hidden = info.acceptingOrders;
    els.welcomeClosed.textContent = `Quán nhận đơn từ ${info.hours.open} đến ${info.hours.lastOrder}. Giờ anh/chị vẫn hỏi món được nhé.`;
    els.hotlineText.textContent = info.hotline;
    els.hotline.href = `tel:${info.hotline.replace(/\D/g, "")}`;
  } catch {
    els.statusText.textContent = "Chưa kết nối được với quán";
    return;
  }
  // The menu and facts are extra: if they cannot be drawn, the status line above still stands.
  try {
    renderRestaurant(info);
  } catch (error) {
    console.error("menu", error);
  }
}

// ---------------------------------------------------------------- start

// A reload while a reply was on its way: offer to fetch it. Sent again with the same id, the
// message gets the reply the server was writing, not a second one.
const last = state.messages.at(-1);
if (last?.role === "customer" && !state.ended) {
  state.messages.push({ role: "error", text: "Dạ trang vừa tải lại khi em đang trả lời, anh/chị bấm Gửi lại giúp em nhé.", retry: last.text, retryId: last.id });
  state.suggestions = []; // they answered the reply before this message
  save();
}
renderMessages();
renderPad();
renderReplies();
if (state.ended) end();
fitInput();
loadStatus();
if (state.messages.length) scrollToEnd(false);

// The dock grows (a notice, the pad bar): keep the newest message in view if it was.
let dockHeight = 0;
new ResizeObserver(([entry]) => {
  const grew = entry.contentRect.height > dockHeight;
  dockHeight = entry.contentRect.height;
  const nearEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - dockHeight - 80;
  if (grew && nearEnd && state.messages.length) scrollToEnd(false);
}).observe(els.dock);

// The fade above the dock says "more below": it shows only while content runs under the dock,
// not over the empty space after the last message or the menu.
function contentBottom(node) {
  if (!node.getClientRects().length) return 0; // hidden
  return node.getBoundingClientRect().bottom - parseFloat(getComputedStyle(node).paddingBottom);
}
function updateFade() {
  const end = Math.max(contentBottom(els.welcome), contentBottom(els.messages));
  els.dock.classList.toggle("is-clear", end <= els.dock.getBoundingClientRect().top);
}
window.addEventListener("scroll", updateFade, { passive: true });
// The body keeps at least the window's height, so watch what grows inside it: the welcome
// (a menu tab) and the conversation.
const fadeWatch = new ResizeObserver(updateFade);
fadeWatch.observe(els.welcome);
fadeWatch.observe(els.messages);
