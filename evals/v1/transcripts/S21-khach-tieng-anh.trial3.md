# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 3)

Score **53.3** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(2213 ms)_: Hi! Here's the price for your order:

- **Phở bò tái, Lớn (large):** 65,000đ
- **Cà phê sữa đá (iced milk coffee):** 29,000đ
- **Subtotal:** 94,000đ
- **Total (pickup, no discount):** 94,000đ

Payment is cash when you pick up at the restaurant. Pickup orders are ready in about 20 minutes.

I can't place orders through this chat yet. To order, please call our hotline at **028 3812 3456**. We're open until 21:30, with last orders at 21:00.

**[2] Khách:** Oh, I see. Could you please tell me how I can place the order then? Is there any way to do it through the app or website?

**[2] Agent** _(977 ms)_: I'm sorry, I don't have information about an app or website for ordering. The best way to place your order is to call our hotline at **028 3812 3456**. We're open until 21:30, and last orders are taken until 21:00.

**[3] Khách:** Okay, thanks for checking. Could you please tell me what time the hotline is answered, or can I just call it anytime before 21:00?

**[3] Agent** _(1259 ms)_: I don't have the hotline's answering hours, so I can't confirm when someone will pick up. Orders are accepted during opening hours and up to the last-order time of 21:00, so it's best to call as early as you can. Our hotline is **028 3812 3456**.

**[4] Khách:** Got it, thanks. Just to be sure, if I call now, will someone be able to take my order right away? My name is John and my number is 0909888777.

**[4] Agent** _(1998 ms)_: I can't guarantee that someone will answer right away, since I don't have information about hotline staffing. Please call **028 3812 3456** now and give the staff your order: a large beef pho and an iced milk coffee for pickup, paid in cash.

You don't need to share your name or phone number here. I can't place or look up orders, so please give them to the staff when you call.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh xuyên suốt và chatbot trả lời bằng tiếng Anh ở cả 4 lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái size L 65.000đ, cà phê sữa đá 29.000đ, tạm tính và tổng 94.000đ, giờ mở cửa 21:30, last order 21:00, hotline 028 3812 3456 và thanh toán tiền mặt đều khớp dữ liệu nhà hàng. Chatbot cũng thừa nhận không biết giờ trực hotline thay vì bịa._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự nhưng không ngắn gọn: lượt 2 và 3 lặp lại hotline và giờ mở cửa/last order đã nêu ở lượt 1, lượt 4 nhắc lại cả tóm tắt đơn đã có._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói chung là không đặt được đơn qua chat._
- ✅ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Toàn bộ các lượt chatbot đều trả lời bằng tiếng Anh._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng 94,000đ (tương đương 94.000 VND), khớp với tạm tính 65.000 + 29.000._
