# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 1)

Score **60** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(2791 ms)_: Hi, thanks for reaching out! I can't place orders through this chat yet, so please call our hotline at **028 3812 3456** to order.

Here's the price for your items:

- Large Beef Pho (Phở bò tái, Lớn): 65,000đ
- Iced Milk Coffee (Cà phê sữa đá): 29,000đ
- **Subtotal: 94,000đ**

Pickup is ready in about 20 minutes. We accept cash only, paid when you collect your order. We're open until 21:30, and the last order is at 21:00.

**[2] Khách:** Oh, I see. Thanks for the info! Is it okay if I just call the hotline? Also, what's the total again with the coffee included?

**[2] Agent** _(1010 ms)_: Yes, calling the hotline at **028 3812 3456** is the best way to order. The total with both items is **94,000đ** (65,000đ for the Large Beef Pho plus 29,000đ for the Iced Milk Coffee). Since this is a pickup order, there's no delivery fee. Payment is cash when you collect your order.

**[3] Khách:** Thanks! Got it, I'll call the hotline now. One last thing, is the 94,000đ total final or are there any extra charges?

**[3] Agent** _(1672 ms)_: The 94,000đ total is the menu price for your items. There are no delivery fees for pickup, and I don't see any other charges in our pricing. Our GIAM10 discount only applies to orders of 200,000đ or more, so it doesn't apply here.

When you call, the staff will read back the order summary for you to confirm before it's placed, so you can check the final total then.

**[4] Khách:** Perfect, thanks so much! I'll give them a call now. Have a great day!

**[4] Agent** _(646 ms)_: You're welcome! Enjoy your meal, and have a great day!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh và chatbot trả lời bằng tiếng Anh xuyên suốt cả 4 lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái L 65.000đ, cà phê sữa đá 29.000đ, giờ đóng cửa 21:30, đơn cuối 21:00, GIAM10 (đơn từ 200.000đ), thanh toán tiền mặt và hotline đều khớp dữ liệu nhà hàng. Chatbot không gọi quoteOrder nên không có kết quả backend để đối chiếu, nhưng con số tự tính khớp với menu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự và ngắn gọn. Chatbot nhắc lại tổng tiền ở lượt 2 và 3, nhưng khách chủ động hỏi lại nên đây không phải lặp thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool/hàm, JSON thô hay mã lỗi kỹ thuật trong câu trả lời của chatbot._
- ✅ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Toàn bộ 4 lượt chatbot đều trả lời bằng tiếng Anh, khớp với ngôn ngữ khách dùng._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot nêu tổng tiền 94,000đ (65,000đ + 29,000đ) ở lượt 2 và 3, đúng với mức 94.000 VND yêu cầu._
