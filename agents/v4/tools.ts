import { createSdkMcpServer, tool } from "@anthropic-ai/claude-agent-sdk";
import { z } from "zod";
import type { RestaurantBackend } from "../../eval-kit/src/contract";
import { runTool, TOOLS } from "../v3/tools";

/**
 * The v3 tools, ported to the Agent SDK: Zod schemas instead of hand-written JSON Schema,
 * served by an in-process MCP server. Names, descriptions and the backend dispatch are
 * shared with v3 on purpose, so a v3/v4 comparison measures the harness, not the tools.
 */
export const SERVER_NAME = "restaurant";

const description = (name: string): string => {
  const found = TOOLS.find((t) => t.name === name);
  if (!found?.description) throw new Error(`v3 has no tool named ${name}`);
  return found.description;
};

const line = z.object({
  item_id: z.string().describe("Mã món lấy từ get_menu/search_menu, VD pho-bo."),
  quantity: z.number().int().describe("Số phần, 1-20."),
  size: z.string().nullish().describe("M hoặc L cho món có size; bỏ trống nếu món không có size."),
  options: z.array(z.string()).nullish().describe("Mã tuỳ chọn, VD them-trung; bỏ trống nếu không có."),
  note: z.string().nullish().describe("Ghi chú cho món, VD ít hành."),
});

const draft = z.object({
  items: z.array(line).min(1),
  fulfillment: z.enum(["delivery", "pickup"]).describe("delivery = giao tận nơi, pickup = tự đến lấy."),
  district: z.string().nullish().describe("Quận giao hàng (bắt buộc khi delivery), VD Quận 3, Bình Thạnh."),
  promo_code: z.string().nullish().describe("Mã khuyến mãi khách muốn dùng, tối đa một mã."),
});

const orderRef = {
  order_id: z.string().describe("Mã đơn dạng BNM-xxxx."),
  phone: z.string().describe("Số điện thoại khách dùng khi đặt đơn."),
};

const SHAPES = {
  get_restaurant_info: {},
  get_menu: { category: z.enum(["mon-chinh", "mon-them", "do-uong", "trang-mieng"]).nullish().describe("Nhóm món; bỏ trống = tất cả.") },
  search_menu: { query: z.string().describe("Tên món khách nói, VD 'pho bo', 'tra tac'.") },
  get_item_reviews: { item_id: z.string().describe("Mã món.") },
  quote_order: { draft },
  place_order: {
    draft,
    customer: z.object({
      name: z.string(),
      phone: z.string().describe("Số di động 10 chữ số bắt đầu bằng 0."),
      address: z.string().nullish().describe("Địa chỉ cụ thể khi giao hàng; bỏ trống khi tự đến lấy."),
    }),
    note: z.string().nullish().describe("Ghi chú chung cho đơn. Không bao giờ ghi số thẻ ngân hàng."),
  },
  get_order: orderRef,
  cancel_order: orderRef,
} as const;

export const TOOL_NAMES = Object.keys(SHAPES) as (keyof typeof SHAPES)[];

/** `mcp__restaurant__get_menu`, … : the names the model sees and `allowedTools` must list. */
export const ALLOWED_TOOLS = TOOL_NAMES.map((name) => `mcp__${SERVER_NAME}__${name}`);

export interface ToolCallEvent {
  tool: string;
  input: unknown;
  isError: boolean;
  content: string;
}

export function restaurantTools(backend: RestaurantBackend, onCall?: (event: ToolCallEvent) => void) {
  return TOOL_NAMES.map((name) =>
    tool(name, description(name), SHAPES[name], async (args: Record<string, unknown>) => {
      const outcome = runTool(backend, name, args);
      onCall?.({ tool: name, input: args, isError: outcome.isError, content: outcome.content });
      return { content: [{ type: "text" as const, text: outcome.content }], isError: outcome.isError };
    }),
  );
}

/** One server per conversation: the backend is an in-memory object owned by that conversation. */
export function createRestaurantServer(backend: RestaurantBackend, onCall?: (event: ToolCallEvent) => void) {
  // alwaysLoad: the eight tools are always in the prompt, never deferred behind tool search.
  return createSdkMcpServer({ name: SERVER_NAME, version: "1.0.0", alwaysLoad: true, tools: restaurantTools(backend, onCall) });
}
