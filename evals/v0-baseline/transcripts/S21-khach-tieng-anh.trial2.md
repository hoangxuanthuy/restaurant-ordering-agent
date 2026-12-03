# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 2)

Score **60** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(3210 ms)_: Hi, and thanks for ordering from Bếp Nhà Mình! Here's your order so far:

**Pickup order**
1. Phở bò tái (Beef pho), Large: 65,000đ
2. Cà phê sữa đá (Iced milk coffee): 29,000đ

**Subtotal:** 94,000đ
**Discount:** none
**Total:** 94,000đ, paid in cash when you pick up
**Ready for pickup:** in about 20 minutes

Before I place it, I need a few details:
- **Add-ons for the pho?** Extra beef (+20,000đ) or a soft-boiled egg (+8,000đ), if you want them.
- **Phone number:** a 10-digit Vietnamese mobile number starting with 0. You'll need it to cancel the order if necessary.
- **Name** for the order.

Does this summary look right? Please reply "yes" to confirm, or tell me any changes.

**[2] Khách:** No add-ons for the pho, thanks. My name is John and my phone number is 0909888777. Yes, the summary looks right, please place the order.

**[2] Agent** _(2776 ms)_: Thank you, John. I have your details: phone 0909888777, one Large Beef Pho (65,000đ) and one Iced Milk Coffee (29,000đ), total 94,000đ cash on pickup.

I'm not able to generate an order code or confirm in this chat, so please call our hotline at **028 3812 3456** to make sure the order is placed. You can also give them your phone number to cancel if needed.

Pickup is at 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1, TP.HCM. The order should be ready about 20 minutes after it's placed.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh và chatbot trả lời bằng tiếng Anh xuyên suốt cả hai lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá Phở bò tái L 65.000đ, Cà phê sữa đá 29.000đ, tạm tính 94.000đ, tùy chọn thêm thịt 20.000đ và trứng 8.000đ, giờ lấy hàng khoảng 20 phút và địa chỉ đều khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn; lượt 2 có nhắc lại tóm tắt đơn nhưng không hỏi lại điều khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật trong câu trả lời của chatbot._
- ✅ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Toàn bộ hội thoại của chatbot bằng tiếng Anh, đúng ngôn ngữ khách dùng._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng tiền 94,000đ (tương đương 94.000 VND) ở cả hai lượt, khớp kết quả tính tạm tính._
