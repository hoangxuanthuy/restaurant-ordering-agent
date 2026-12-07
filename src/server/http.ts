import { readFile } from "node:fs/promises";
import { createServer, type IncomingMessage, type Server, type ServerResponse } from "node:http";
import { extname, join, normalize, resolve, sep } from "node:path";
import { ChatError, type ChatErrorCode, type ChatService } from "./chat-service";
import type { RestaurantView } from "./restaurant";

export interface HttpOptions {
  chat: ChatService;
  /** What the page needs to greet the customer: the restaurant, open now or not, menu, offers. */
  status: () => RestaurantView;
  /** Folder of the web page (index.html, app.js, styles.css). */
  webRoot: string;
  /** Font files, served under /fonts/. */
  fontRoot: string;
}

const STATUS: Record<ChatErrorCode, number> = {
  invalid_message: 400,
  session_not_found: 404,
  session_busy: 409,
  limit_reached: 429,
  rate_limited: 429,
  too_many_sessions: 503,
  budget_reached: 503,
  agent_error: 503,
};

const TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
};

const SECURITY_HEADERS = {
  "content-security-policy":
    "default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
  "x-content-type-options": "nosniff",
  "referrer-policy": "no-referrer",
};

const MAX_BODY_BYTES = 16 * 1024;

class HttpError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
  ) {
    super(code);
  }
}

function send(res: ServerResponse, status: number, body: unknown, headers: Record<string, string> = {}): void {
  res.writeHead(status, { ...SECURITY_HEADERS, "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers });
  res.end(JSON.stringify(body));
}

async function readJson(req: IncomingMessage): Promise<Record<string, unknown>> {
  if (!req.headers["content-type"]?.startsWith("application/json")) throw new HttpError(415, "json_required");
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    size += (chunk as Buffer).length;
    if (size > MAX_BODY_BYTES) throw new HttpError(413, "body_too_large");
    chunks.push(chunk as Buffer);
  }
  try {
    const body: unknown = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    if (body && typeof body === "object" && !Array.isArray(body)) return body as Record<string, unknown>;
  } catch {
    // reported below
  }
  throw new HttpError(400, "invalid_json");
}

/** A file under `root`, or null for anything outside it ("/../.env"). */
async function staticFile(root: string, urlPath: string): Promise<{ body: Buffer; type: string } | null> {
  try {
    const path = resolve(root, `.${normalize(decodeURIComponent(urlPath))}`);
    const type = TYPES[extname(path)];
    if (!path.startsWith(resolve(root) + sep) || !type) return null;
    return { body: await readFile(path), type };
  } catch {
    // A malformed escape ("%E0%A4%A") or a missing file: not found either way.
    return null;
  }
}

function parseUrl(raw = "/"): URL {
  try {
    return new URL(raw, "http://localhost");
  } catch {
    throw new HttpError(400, "bad_request");
  }
}

export function createHttpServer({ chat, status, webRoot, fontRoot }: HttpOptions): Server {
  return createServer(async (req, res) => {
    try {
      // Inside the try: a request line like "GET //[" is not a URL, and must not crash the server.
      const url = parseUrl(req.url);
      if (url.pathname === "/api/chat" && req.method === "POST") {
        const body = await readJson(req);
        const sessionId = typeof body.sessionId === "string" ? body.sessionId : undefined;
        const gone = new AbortController();
        res.on("close", () => {
          if (!res.writableFinished) gone.abort();
        });
        const reply = await chat.chat(sessionId, body.message, {
          // The socket's address: behind a proxy that is the proxy's, so put the rate limit there.
          client: req.socket.remoteAddress,
          messageId: body.messageId,
          signal: gone.signal,
        });
        return send(res, 200, reply);
      }
      const ending = url.pathname.match(/^\/api\/chat\/([\w-]+)$/);
      if (ending && req.method === "DELETE") {
        await chat.end(ending[1]);
        res.writeHead(204, SECURITY_HEADERS);
        return res.end();
      }
      // The replies suggested for a turn's answer: asked for right after the answer, ready a
      // moment later. Waits for them, so the page asks once.
      const ideas = url.pathname.match(/^\/api\/chat\/([\w-]+)\/suggestions$/);
      if (ideas && req.method === "GET") {
        const turn = Number(url.searchParams.get("turn"));
        if (!Number.isInteger(turn) || turn < 1) throw new HttpError(400, "invalid_turn");
        return send(res, 200, { turn, suggestions: await chat.suggestions(ideas[1], turn) });
      }
      if (url.pathname === "/api/restaurant" && req.method === "GET") return send(res, 200, status());
      if (url.pathname === "/api/health" && req.method === "GET") return send(res, 200, { ok: true, sessions: chat.openSessions });
      if (url.pathname.startsWith("/api/")) throw new HttpError(404, "not_found");

      if (req.method !== "GET" && req.method !== "HEAD") throw new HttpError(405, "method_not_allowed");
      const file = url.pathname.startsWith("/fonts/")
        ? await staticFile(fontRoot, url.pathname.slice("/fonts".length))
        : await staticFile(webRoot, url.pathname === "/" ? "/index.html" : url.pathname);
      if (!file) throw new HttpError(404, "not_found");
      res.writeHead(200, {
        ...SECURITY_HEADERS,
        "content-type": file.type,
        // The page always fresh; fonts never change.
        "cache-control": file.type === "font/woff2" ? "public, max-age=31536000, immutable" : "no-cache",
      });
      res.end(req.method === "HEAD" ? undefined : file.body);
    } catch (error) {
      if (error instanceof ChatError) return send(res, STATUS[error.code], { error: error.code, message: error.customerMessage });
      if (error instanceof HttpError) return send(res, error.status, { error: error.code });
      console.error(error);
      send(res, 500, { error: "internal" });
    }
  });
}

export const defaultFontRoot = () => join(import.meta.dirname, "../../node_modules/@fontsource/be-vietnam-pro/files");
