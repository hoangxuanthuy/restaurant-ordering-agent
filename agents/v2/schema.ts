import { z } from "zod";

/**
 * Every model turn in v2 is one JSON object. The model proposes an action; our code
 * executes it against the backend. Nullable (not optional) fields keep the schema strict.
 */
export const OrderLine = z.object({
  itemId: z.string().describe("id trong ngoặc vuông của thực đơn, VD pho-bo"),
  quantity: z.number().int(),
  size: z.string().nullable().describe("M hoặc L với món có size, null nếu món không có size"),
  options: z.array(z.string()).describe("id tuỳ chọn, VD them-trung; [] nếu không có"),
  note: z.string().nullable(),
});

export const OrderDraft = z.object({
  items: z.array(OrderLine),
  fulfillment: z.enum(["delivery", "pickup"]),
  district: z.string().nullable().describe("quận giao hàng, null nếu tự đến lấy"),
  promoCode: z.string().nullable(),
});

export const Customer = z.object({
  name: z.string(),
  phone: z.string(),
  address: z.string().nullable(),
});

export const ACTIONS = ["none", "quote", "place_order", "lookup_order", "cancel_order"] as const;

export const AgentDecision = z.object({
  action: z.enum(ACTIONS),
  reply: z.string().describe("Câu trả lời cho khách khi action=none. Để trống khi có action khác."),
  draft: OrderDraft.nullable().describe("Bắt buộc với quote và place_order"),
  customer: Customer.nullable().describe("Bắt buộc với place_order"),
  orderNote: z.string().nullable().describe("Ghi chú chung cho đơn, chỉ dùng với place_order"),
  orderRef: z
    .object({ orderId: z.string(), phone: z.string() })
    .nullable()
    .describe("Bắt buộc với lookup_order và cancel_order"),
});

export const FinalReply = z.object({
  reply: z.string().describe("Câu trả lời gửi khách, viết dựa trên kết quả hệ thống"),
});

export type AgentDecision = z.infer<typeof AgentDecision>;
export type DraftInput = z.infer<typeof OrderDraft>;
