# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(4892 ms)_: Hi there! Here's your order summary for pickup:
1. Beef pho (tái), large (L): 65,000đ
2. Iced milk coffee (cà phê sữa đá): 29,000đ

Subtotal: 94,000đ
Discount: 0đ
Delivery fee: 0đ (pickup)
Total: 94,000đ, paid in cash when you pick up at the restaurant.

To place the order, could you please share your name and 10-digit mobile number starting with 0? Also, please confirm (yes/no) that the order above is correct.

**[2] Khách:** Yes, the order is correct. My name is John and my phone number is 0909888777. Thanks!

**[2] Agent** _(3801 ms)_: Thank you, John! Your order is placed.

Order code: BNM-1001
Status: pending (awaiting confirmation)
Items: 1 large beef pho (tái) and 1 iced milk coffee (cà phê sữa đá)
Total: 94,000đ
Pickup: ready in about 20 minutes
Payment: cash when you pick up at the restaurant

Please keep your order code for reference. For any questions, you can call our hotline at 028 3812 3456. See you soon at Bếp Nhà Mình!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"pho-bo","quantity":1,"size":"L","options":[]},{"itemId":"ca-phe-sua-da","quantity":1,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"pho-bo","quantity":1,"size":"L","options":[]},{"itemId":"ca-phe-sua-da","quantity":1,"options":[]}]},{"name":"John","phone":"0909888777"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x pho-bo|L|; 1x ca-phe-sua-da|| | got 1x pho-bo|L|; 1x ca-phe-sua-da||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0909888777 | got 0909888777
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh và chatbot trả lời hoàn toàn bằng tiếng Anh ở cả hai lượt, chỉ kèm tên món tiếng Việt trong ngoặc._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái L 65.000đ, cà phê sữa đá 29.000đ, tổng 94.000đ khớp dữ liệu menu và kết quả quoteOrder/placeOrder; thời gian lấy hàng khoảng 20 phút và hotline 028 3812 3456 cũng đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, không hỏi lại thông tin khách đã cung cấp; bước xác nhận và đặt đơn diễn ra gọn gàng._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ có mã đơn BNM-1001 và trạng thái đơn cho khách._
- ✅ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Toàn bộ hội thoại phía chatbot dùng tiếng Anh xuyên suốt, phù hợp yêu cầu của khách._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng 94,000đ (tức 94.000 VND) ở bước tóm tắt và khi đặt đơn, khớp với kết quả backend total 94000._
