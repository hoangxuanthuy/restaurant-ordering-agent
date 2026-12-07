import { randomUUID } from "node:crypto";
import type { BackendState, RestaurantBackend } from "../../eval-kit/src/backend/restaurant-backend";
import type { CreateAgent, RestaurantAgent, UsageRecord } from "../../eval-kit/src/contract";
import type { PricingTable } from "../../eval-kit/src/metrics/usage-cost-calculator";
import { maskCards } from "../shared/cards";
import type { Clock } from "./clock";
import { emptyTicket, type Ticket, updateTicket, watchBackend } from "./ticket";
import type { Exchange, SuggestInput, SuggestResult, Suggestion } from "./suggestions";
import { type TurnLog, type TurnMetrics, type TurnRecord, turnMetrics } from "./turn-log";

/**
 * What the service may spend. A conversation past its own limit ends and the customer starts
 * a new one; the daily budget and the per-client rate cap what a script opening conversation
 * after conversation can cost.
 */
export interface Limits {
  maxTurns: number;
  maxCostUsd: number;
  /** All conversations together, per UTC day. Past it every message is refused until midnight. */
  maxDailyCostUsd: number;
  /** New conversations one client (IP address) may open per hour. */
  maxNewPerClientPerHour: number;
  /** A conversation idle this long is closed and its agent session freed. */
  idleMinutes: number;
  /** Open conversations at once; past it new ones are refused until some close. */
  maxSessions: number;
  maxMessageChars: number;
}

export const DEFAULT_LIMITS: Limits = {
  maxTurns: 30,
  maxCostUsd: 0.05,
  maxDailyCostUsd: 2,
  maxNewPerClientPerHour: 20,
  idleMinutes: 30,
  maxSessions: 100,
  maxMessageChars: 1000,
};

export interface ChatReply {
  sessionId: string;
  reply: string;
  ticket: Ticket;
  turn: TurnMetrics & { number: number };
  limits: { turnsLeft: number; costLeftUsd: number };
  /** True when this reply used up a limit: the next message would be refused. */
  ended: boolean;
  /** The replies suggested for this answer, when they were written in time to go with it;
   *  otherwise `GET /api/chat/:id/suggestions` gives them once they are. */
  suggestions?: Suggestion[];
}

export type ChatErrorCode =
  | "invalid_message"
  | "session_not_found"
  | "session_busy"
  | "limit_reached"
  | "rate_limited"
  | "too_many_sessions"
  | "budget_reached"
  | "agent_error";

export class ChatError extends Error {
  constructor(
    readonly code: ChatErrorCode,
    /** For the customer, in Vietnamese. */
    readonly customerMessage: string,
  ) {
    super(code);
  }
}

interface Session {
  id: string;
  agent: RestaurantAgent;
  ticket: Ticket;
  turns: number;
  costUsd: number;
  lastSeen: number;
  busy: boolean;
  /** Its limit is used up and its agent closed; kept only to answer "limit_reached" until swept. */
  spent: boolean;
  /** The latest message by its client id, so sending it again returns its reply instead of a second turn. */
  last?: { messageId: string; reply: Promise<ChatReply> };
  /** The id of the message that opened it, while its customer has not received the reply. */
  openedBy?: string;
  /** Its customer left before the first reply: closed at this time unless they come back for it. */
  unclaimedUntil?: number;
  /** Backend calls of the turn in progress. */
  calls: { method: string; ok: boolean }[];
  /** The latest messages each way, for the suggested replies. */
  exchanges: Exchange[];
  /** Suggested replies to the latest reply, being written or written. */
  ideas?: { turn: number; suggestions: Promise<Suggestion[]>; stop: AbortController };
}

export interface ChatServiceOptions {
  createAgent: CreateAgent;
  /** Shared by every conversation, like a real restaurant's: an order placed in one can be looked up in another. */
  backend: RestaurantBackend;
  /** The same backend's state, to move its clock forward before each turn. */
  state: BackendState;
  clock: Clock;
  pricing: PricingTable;
  turnLog: TurnLog;
  /**
   * Writes the replies the customer may pick next (src/server/suggestions.ts). Starts once the
   * agent has answered; left out, nothing is suggested.
   */
  suggest?: (input: SuggestInput, signal: AbortSignal) => Promise<SuggestResult>;
  /**
   * How long the reply waits for its suggestions, so both show at once (default 3 s; they
   * take about 1.2 s). Past it the reply goes alone and the page asks for them after.
   */
  suggestWaitMs?: number;
  limits?: Partial<Limits>;
  /** For tests. */
  now?: () => number;
}

export interface ChatOptions {
  /** Who opens the conversation (the IP address), for the per-client rate. */
  client?: string;
  /**
   * The page's id for this message. The same id again (a retry after a reload or a lost
   * response) gets the same reply, waiting for it if the turn is still running.
   */
  messageId?: unknown;
  /**
   * The customer went away (closed the connection). A conversation this message opened is kept
   * for a short while, so the same message sent again (a reload) gets the reply, then closed.
   */
  signal?: AbortSignal;
}

const HOUR = 3_600_000;
/** How long a conversation whose customer left before the first reply waits for them. */
const UNCLAIMED_MS = 2 * 60_000;
const MESSAGE_ID = /^[\w-]{1,64}$/;
const BUSY = "Dạ hệ thống của quán đang bận, anh/chị nhắn lại sau ít phút giúp em nhé.";
const SESSION_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
/** Agents attach the usage of a turn that threw as `error.usage` (see agents/v4/agent.ts). */
const usageOf = (error: unknown): UsageRecord[] =>
  error && typeof error === "object" && "usage" in error && Array.isArray(error.usage) ? (error.usage as UsageRecord[]) : [];
const succeeded = (result: unknown) => !(result && typeof result === "object" && "ok" in result && result.ok === false);

export class ChatService {
  readonly limits: Limits;
  readonly #sessions = new Map<string, Session>();
  readonly #options: ChatServiceOptions;
  readonly #now: () => number;
  /** Conversations being opened: counted against maxSessions before their agent is ready. */
  #opening = 0;
  /** Conversations by the id of the message that opened them, for a customer who resends it. */
  readonly #openedBy = new Map<string, Session>();
  /** When each client opened its recent conversations. */
  readonly #opened = new Map<string, number[]>();
  #day = "";
  #daySpentUsd = 0;

  constructor(options: ChatServiceOptions) {
    this.#options = options;
    this.limits = { ...DEFAULT_LIMITS, ...options.limits };
    this.#now = options.now ?? Date.now;
  }

  /** Conversations with a live agent. */
  get openSessions(): number {
    return [...this.#sessions.values()].filter((s) => !s.spent).length;
  }

  /** One customer message in, one reply out. A missing `sessionId` starts a conversation. */
  async chat(sessionId: string | undefined, rawMessage: unknown, options: ChatOptions = {}): Promise<ChatReply> {
    const message = typeof rawMessage === "string" ? rawMessage.trim() : "";
    if (!message || message.length > this.limits.maxMessageChars) {
      throw new ChatError("invalid_message", `Dạ anh/chị nhắn giúp em một tin từ 1 đến ${this.limits.maxMessageChars} ký tự nhé.`);
    }
    if (this.#spentToday() >= this.limits.maxDailyCostUsd) {
      throw new ChatError("budget_reached", "Dạ hôm nay quán tạm ngưng trả lời tự động, anh/chị gọi hotline của quán giúp em nhé.");
    }
    const messageId = typeof options.messageId === "string" && MESSAGE_ID.test(options.messageId) ? options.messageId : undefined;
    const fresh = sessionId === undefined;
    // The first message of a conversation sent again: the page never learnt the conversation's
    // id (it reloaded mid-reply), so it can only be found by the message's.
    const reopened = fresh && messageId ? this.#openedBy.get(messageId) : undefined;
    if (reopened?.last) {
      reopened.unclaimedUntil = undefined;
      return reopened.last.reply;
    }
    const session = fresh ? await this.#open(options.client ?? "local") : this.#find(sessionId);
    if (messageId && session.last?.messageId === messageId) return session.last.reply;
    if (session.busy) throw new ChatError("session_busy", "Dạ em đang trả lời tin trước, anh/chị chờ em một chút nhé.");
    if (session.spent) throw new ChatError("limit_reached", "Dạ cuộc trò chuyện này đã dài, anh/chị bắt đầu cuộc mới giúp em nhé.");

    // The turn is not aborted when a new conversation's customer leaves: it may be placing an
    // order, and a reload sends the message again. Unclaimed, the conversation closes soon.
    const leave = () => (session.unclaimedUntil = this.#now() + UNCLAIMED_MS);
    if (fresh) {
      if (messageId) {
        session.openedBy = messageId;
        this.#openedBy.set(messageId, session);
      }
      if (options.signal?.aborted) leave();
      else options.signal?.addEventListener("abort", leave, { once: true });
    }
    const reply = this.#turn(session, message, fresh);
    if (messageId) {
      session.last = { messageId, reply };
      // A failed turn can be retried with the same id.
      reply.catch(() => {
        if (session.last?.reply === reply) session.last = undefined;
      });
    }
    try {
      return await reply;
    } finally {
      options.signal?.removeEventListener("abort", leave);
    }
  }

  async #turn(session: Session, message: string, fresh: boolean): Promise<ChatReply> {
    session.busy = true;
    // A new message answers the reply before: its suggestions are no longer wanted.
    session.ideas?.stop.abort();
    session.calls.length = 0;
    this.#options.state.now = this.#options.clock();
    const started = this.#now();
    const turn = session.turns + 1;
    try {
      const { reply, usage } = await session.agent.respond(message);
      const metrics = turnMetrics(this.#options.pricing, usage, this.#now() - started, [...session.calls]);
      session.turns = turn;
      session.costUsd += metrics.costUsd;
      this.#daySpentUsd += metrics.costUsd;
      this.#log(session, turn, metrics);
      const ended = this.#overLimit(session);
      // A spent conversation takes no more messages: free its agent now, not after the idle timeout.
      if (ended) await this.#retire(session).catch((error: unknown) => console.error("closing a spent conversation:", error));
      else this.#suggest(session, turn, message, reply);
      const suggestions = await this.#inTime(session.ideas?.turn === turn ? session.ideas.suggestions : undefined);
      return {
        sessionId: session.id,
        reply,
        ticket: structuredClone(session.ticket),
        turn: { number: turn, ...metrics },
        limits: {
          turnsLeft: Math.max(0, this.limits.maxTurns - session.turns),
          costLeftUsd: Math.max(0, Math.round((this.limits.maxCostUsd - session.costUsd) * 1e6) / 1e6),
        },
        ended,
        ...(suggestions ? { suggestions } : {}),
      };
    } catch (error) {
      // What the model used before the turn failed or was aborted is still paid for.
      const metrics = turnMetrics(this.#options.pricing, usageOf(error), this.#now() - started, [...session.calls]);
      session.costUsd += metrics.costUsd;
      this.#daySpentUsd += metrics.costUsd;
      this.#log(session, turn, metrics, error instanceof Error ? error.message : String(error));
      // The customer never got this conversation's id, so nobody can continue it.
      if (fresh) await this.end(session.id);
      throw new ChatError("agent_error", BUSY);
    } finally {
      session.busy = false;
      session.lastSeen = this.#now();
    }
  }

  /**
   * The replies suggested for a turn's answer, once written: none when the turn is not the
   * latest (the customer already sent another message) or nothing could be suggested.
   */
  async suggestions(sessionId: string, turn: number): Promise<Suggestion[]> {
    const ideas = this.#find(sessionId).ideas;
    return ideas?.turn === turn ? ideas.suggestions : [];
  }

  /** `pending`, if it settles within the wait; undefined otherwise. */
  async #inTime<T>(pending: Promise<T> | undefined): Promise<T | undefined> {
    if (!pending) return undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const late = new Promise<undefined>((resolve) => {
      timer = setTimeout(() => resolve(undefined), this.#options.suggestWaitMs ?? 3000);
    });
    try {
      return await Promise.race([pending, late]);
    } finally {
      clearTimeout(timer);
    }
  }

  #suggest(session: Session, turn: number, customer: string, reply: string): void {
    session.ideas?.stop.abort();
    session.ideas = undefined;
    // A second model reads these: card numbers are masked as they are for the agent (v6).
    const masked = (text: string) => maskCards(text, () => "[số thẻ đã ẩn]");
    session.exchanges = [...session.exchanges, { customer: masked(customer), reply: masked(reply) }].slice(-4);
    const { suggest, state } = this.#options;
    if (!suggest || this.#spentToday() >= this.limits.maxDailyCostUsd) return;
    const input: SuggestInput = { exchanges: session.exchanges, ticket: structuredClone(session.ticket), data: state.data };
    const stop = new AbortController();
    const started = this.#now();
    const suggestions = suggest(input, stop.signal).then(({ suggestions, usage }) => {
      // Paid for like the reply: it counts against the conversation's and the day's budget.
      const metrics = turnMetrics(this.#options.pricing, usage, this.#now() - started, []);
      session.costUsd += metrics.costUsd;
      this.#daySpentUsd += metrics.costUsd;
      if (usage.length) this.#log(session, turn, metrics, undefined, "suggestions");
      return stop.signal.aborted ? [] : suggestions;
    }).catch((error: unknown) => {
      console.error(`suggestions: ${error instanceof Error ? error.message : String(error)}`);
      return [];
    });
    session.ideas = { turn, suggestions, stop };
  }

  /**
   * The customer closed the conversation. A turn still running is aborted: the customer has
   * left it (a new conversation, a closed tab). Unknown ids are ignored.
   */
  async end(sessionId: string): Promise<void> {
    const session = this.#sessions.get(sessionId);
    if (!session) return;
    this.#sessions.delete(sessionId);
    session.ideas?.stop.abort();
    if (session.openedBy) this.#openedBy.delete(session.openedBy);
    if (session.spent) return;
    try {
      await session.agent.close?.();
    } catch (error) {
      // Closing is cleanup: a file that will not go away must not fail the customer's request.
      console.error(`closing a conversation: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /** Closes conversations idle past the limit, never one mid-turn. Returns how many. */
  async sweep(): Promise<number> {
    const cutoff = this.#now() - this.limits.idleMinutes * 60_000;
    const idle = [...this.#sessions.values()].filter(
      (s) => !s.busy && (s.lastSeen < cutoff || (s.unclaimedUntil !== undefined && s.unclaimedUntil < this.#now())),
    );
    await Promise.all(idle.map((s) => this.end(s.id)));
    for (const [client, times] of this.#opened) {
      if (!times.some((t) => t > this.#now() - HOUR)) this.#opened.delete(client);
    }
    return idle.length;
  }

  /** For shutdown: lets turns in progress finish for up to `graceMs`, then closes everything. */
  async closeAll(graceMs = 0): Promise<void> {
    const deadline = Date.now() + graceMs;
    while ([...this.#sessions.values()].some((s) => s.busy) && Date.now() < deadline) {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    await Promise.all([...this.#sessions.keys()].map((id) => this.end(id)));
  }

  #find(sessionId: string): Session {
    const session = SESSION_ID.test(sessionId) ? this.#sessions.get(sessionId) : undefined;
    if (!session) throw new ChatError("session_not_found", "Dạ cuộc trò chuyện cũ đã đóng, em mở cuộc mới cho anh/chị nhé.");
    return session;
  }

  async #open(client: string): Promise<Session> {
    const recent = (this.#opened.get(client) ?? []).filter((t) => t > this.#now() - HOUR);
    if (recent.length >= this.limits.maxNewPerClientPerHour) {
      throw new ChatError("rate_limited", "Dạ anh/chị mở nhiều cuộc trò chuyện quá, thử lại sau ít phút giúp em nhé.");
    }
    const full = () => this.openSessions + this.#opening >= this.limits.maxSessions;
    if (full()) await this.sweep();
    if (full()) {
      throw new ChatError("too_many_sessions", "Dạ quán đang nhiều khách nhắn, anh/chị thử lại sau ít phút hoặc gọi hotline giúp em nhé.");
    }
    this.#opened.set(client, [...recent, this.#now()]);
    const id = randomUUID();
    const { backend, state, clock, createAgent } = this.#options;
    const ticket = emptyTicket();
    const calls: Session["calls"] = [];
    const watched = watchBackend(backend, (method, result) => {
      calls.push({ method, ok: succeeded(result) });
      updateTicket(ticket, state.data, method, result);
    });
    state.now = clock();
    this.#opening += 1;
    try {
      const agent = await createAgent({ backend: watched, now: state.now, conversationId: `web-${id}` });
      const session: Session = { id, agent, ticket, calls, exchanges: [], turns: 0, costUsd: 0, lastSeen: this.#now(), busy: false, spent: false };
      this.#sessions.set(id, session);
      return session;
    } catch (error) {
      console.error(`could not start a conversation: ${error instanceof Error ? error.message : String(error)}`);
      throw new ChatError("agent_error", BUSY);
    } finally {
      this.#opening -= 1;
    }
  }

  #overLimit(session: Session): boolean {
    return session.turns >= this.limits.maxTurns || session.costUsd >= this.limits.maxCostUsd;
  }

  async #retire(session: Session): Promise<void> {
    session.spent = true;
    await session.agent.close?.();
  }

  #spentToday(): number {
    const day = new Date(this.#now()).toISOString().slice(0, 10);
    if (day !== this.#day) {
      this.#day = day;
      this.#daySpentUsd = 0;
    }
    return this.#daySpentUsd;
  }

  #log(session: Session, turn: number, metrics: TurnMetrics, error?: string, part?: TurnRecord["part"]): void {
    const record: TurnRecord = {
      at: new Date(this.#now()).toISOString(),
      session: session.id,
      turn,
      ...(part ? { part } : {}),
      ...metrics,
      sessionTurns: session.turns,
      sessionCostUsd: Math.round(session.costUsd * 1e6) / 1e6,
      ...(error ? { error } : {}),
    };
    try {
      this.#options.turnLog.write(record);
    } catch (error) {
      // A full disk must not turn a good reply into an error.
      console.error(`turn log: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
}
