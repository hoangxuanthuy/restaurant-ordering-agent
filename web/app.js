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
  newChat: $("new-chat"),
  pad: $("pad"),
  padToggle: $("pad-toggle"),
  padToggleSummary: $("pad-toggle-summary"),
  padToggleBadge: $("pad-toggle-badge"),
  sheet: $("pad-sheet"),
  sheetBody: $("pad-sheet-body"),
  sheetClose: $("pad-sheet-close"),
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
  return { sessionId: null, messages: [], ticket: { draft: null, orders: [] }, ended: false };
}

// Storage can be blocked (site data off) or full: the page then works without remembering.
function stored(storage, key) {
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}
function store(storage, key, value) {
  try {
    storage.setItem(key, value);
  } catch {
    // not remembered, nothing else lost
  }
}

function load() {
  try {
    const saved = JSON.parse(stored(sessionStorage, STORE_KEY) ?? "null");
    if (saved && Array.isArray(saved.messages)) return { ...emptyState(), ...saved };
  } catch {
    // A damaged entry: start fresh.
  }
  return emptyState();
}

function save() {
  store(sessionStorage, STORE_KEY, JSON.stringify(state));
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

function renderMessages() {
  els.messages.replaceChildren(...state.messages.map(messageNode));
  els.welcome.hidden = state.messages.length > 0;
}

function append(message) {
  state.messages.push(message);
  save();
  els.messages.append(messageNode(message));
  els.welcome.hidden = true;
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
const STATUS = { pending: "Chờ xác nhận", preparing: "Đang chuẩn bị", completed: "Đã xong", cancelled: "Đã huỷ" };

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
    root.append(el("p", "pad-empty", "Chưa có món nào. Khi quán báo giá, từng món và số tiền sẽ hiện ở đây, đúng như quán tính."));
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
els.sheet.addEventListener("click", (event) => {
  if (event.target === els.sheet) els.sheet.close();
});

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
}

// Sent with each message: sending the same id again returns the reply to it, never a second turn.
const messageId = () => globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;

async function send(text, { echo = true, id = messageId() } = {}) {
  const message = text.trim();
  if (!message || waiting || state.ended) return;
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
document.querySelectorAll(".chip").forEach((chip) => chip.addEventListener("click", () => send(chip.textContent)));

els.newChat.addEventListener("click", newConversation);

// ---------------------------------------------------------------- metrics switch

function showMetrics(on) {
  els.showMetrics.setAttribute("aria-pressed", String(on));
  document.body.classList.toggle("show-metrics", on);
  store(localStorage, "bnm-metrics", on ? "1" : "0");
}
showMetrics(stored(localStorage, "bnm-metrics") === "1");
els.showMetrics.addEventListener("click", () => showMetrics(els.showMetrics.getAttribute("aria-pressed") !== "true"));

// ---------------------------------------------------------------- restaurant status

async function loadStatus() {
  try {
    const info = await (await fetch("/api/restaurant")).json();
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
  }
}

// ---------------------------------------------------------------- start

// A reload while a reply was on its way: offer to fetch it. Sent again with the same id, the
// message gets the reply the server was writing, not a second one.
const last = state.messages.at(-1);
if (last?.role === "customer" && !state.ended) {
  state.messages.push({ role: "error", text: "Dạ trang vừa tải lại khi em đang trả lời, anh/chị bấm Gửi lại giúp em nhé.", retry: last.text, retryId: last.id });
  save();
}
renderMessages();
renderPad();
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
