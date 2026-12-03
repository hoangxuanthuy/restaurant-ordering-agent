/**
 * A small stdio MCP server: the Bếp Nhà Mình menu, read-only, for any MCP client (Claude Code,
 * Claude Desktop, the MCP Inspector). It reads eval-kit/data/restaurant.json and answers with
 * the same text the v5 agent's tools produce (agents/v5/menu.ts).
 *
 *   claude mcp add bep-nha-minh -- npx tsx mcp/menu-server.ts      # or use the repo's .mcp.json
 *
 * It is not what the eval agent uses, on purpose: the eval gives every conversation its own
 * in-memory backend (its own clock, orders and sold-out items), created inside the eval's
 * process. A separate server process could only read the file, never that backend, so ordering
 * tools could not work here, and two conversations running at once would share one state.
 * See docs/NOTES.md, v5.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import type { RestaurantData } from "../eval-kit/src/backend/restaurant-types";
import { menuText, searchText } from "../agents/v5/menu";

const DATA_FILE = join(import.meta.dirname, "..", "eval-kit", "data", "restaurant.json");

export function createMenuServer(data: RestaurantData = JSON.parse(readFileSync(DATA_FILE, "utf8"))): McpServer {
  const server = new McpServer({ name: "bep-nha-minh-menu", version: "1.0.0" });
  const text = (body: string) => ({ content: [{ type: "text" as const, text: body }] });
  const readOnly = { readOnlyHint: true, openWorldHint: false };

  server.registerTool(
    "get_menu",
    {
      description: `Thực đơn nhà hàng ${data.name}, mỗi dòng một món: mã, giá theo size, tuỳ chọn, dị ứng, còn/hết.`,
      inputSchema: { category: z.enum(["mon-chinh", "mon-them", "do-uong", "trang-mieng"]).optional().describe("Lọc theo nhóm món.") },
      annotations: readOnly,
    },
    async ({ category }) => text(menuText(data.menu.filter((m) => !category || m.category === category), data.allergenNames)),
  );

  server.registerTool(
    "search_menu",
    {
      description: "Tìm món theo tên hoặc tên gọi khác, có dấu hay không đều được (VD 'phở bò', 'iced coffee').",
      inputSchema: { query: z.string().describe("Tên món cần tìm.") },
      annotations: readOnly,
    },
    async ({ query }) => text(searchText(data.menu, query, data.allergenNames)),
  );

  return server;
}

if (import.meta.main) {
  // stdout carries the protocol; anything else must go to stderr.
  await createMenuServer().connect(new StdioServerTransport());
  console.error("bep-nha-minh-menu: listening on stdio");
}
