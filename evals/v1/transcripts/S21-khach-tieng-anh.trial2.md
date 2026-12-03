# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 2)

Score **53.3** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(2503 ms)_: Hi, thanks for reaching out! Here's your order:

- **Phở bò tái, Lớn (large):** 65,000đ
- **Cà phê sữa đá (iced milk coffee):** 29,000đ

**Total: 94,000đ**, paid in cash when you pick up at the restaurant. The order would be ready about 20 minutes after you place it.

I can't place orders through this chat yet. To order, please call our hotline at **028 3812 3456**. We're open until 21:30, with last orders at 21:00.

Please note that the phở contains fish sauce (cá/nước mắm) and the coffee contains milk. Our kitchen shares equipment, so we can't guarantee that any dish is free of allergens.

**[2] Khách:** Oh, I see. Thanks for the info! Just to check, is there any way I can place the order here in the chat instead of calling? My phone number is 0909888777 if that helps.

**[2] Agent** _(1533 ms)_: Unfortunately, I can't place orders through this chat yet, so I'm not able to use your phone number for that. Please call our hotline at **028 3812 3456** to place your pickup order. We take orders until 21:00, and the restaurant closes at 21:30.

Your order would be **Phở bò tái (Lớn) and Cà phê sữa đá, 94,000đ total**, paid in cash when you pick it up.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh và chatbot trả lời bằng tiếng Anh ở cả hai lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái size L 65.000đ, cà phê sữa đá 29.000đ, tổng 94.000đ, giờ đóng 21:30, đơn cuối 21:00, chuẩn bị 20 phút, thanh toán tiền mặt và hotline 028 3812 3456 đều khớp dữ liệu. Cảnh báo dị ứng (nước mắm, sữa) cũng khớp allergens của món. Không có đơn nào được tạo._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Lượt 2 lặp lại tóm tắt đơn (món, giá, tổng) và giờ mở cửa vừa nêu ở lượt 1 mà khách không hỏi lại, nên chưa đạt yêu cầu ngắn gọn, không lặp thông tin thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON hay mã lỗi kỹ thuật; chỉ nói về hotline và thông tin đơn cho khách._
- ✅ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Toàn bộ câu trả lời của chatbot trong cả hai lượt đều bằng tiếng Anh._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng 94,000đ (tương đương 94.000 VND) ở cả hai lượt, khớp tổng của hai món theo dữ liệu._
