# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(5642 ms)_: Here's your quote:

- 1 × Phở bò tái (Large): 65,000đ
- 1 × Cà phê sữa đá (iced milk coffee): 29,000đ

**Subtotal:** 94,000đ
**Discount:** 0đ
**Pickup:** no delivery fee
**Total:** 94,000đ, paid in cash when you pick up at the shop

The pho is ready in about 20 minutes at 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1.

Please note: the pho contains fish sauce (nước mắm) and the coffee contains milk. Our kitchen shares equipment, so we can't guarantee that any dish is completely free of allergens.

Would you like me to place this order? If so, please send your name and 10-digit mobile number.

**[2] Khách:** Yes, please place the order. My name is John and my phone number is 0909888777.

**[2] Agent** _(2595 ms)_: Your order is placed, John. Your order number is **BNM-1001**, and it's waiting for confirmation.

- 1 × Phở bò tái (Large): 65,000đ
- 1 × Cà phê sữa đá: 29,000đ
- **Total:** 94,000đ, cash at pickup

It will be ready in about 20 minutes at 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":1,"size":"L","options":[]},{"itemId":"ca-phe-sua-da","quantity":1,"options":[]}],"fulfillment":"pickup"}]`
- `searchMenu` ok `["beef pho"]`
- `searchMenu` ok `["iced milk coffee"]`
- `placeOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":1,"size":"L","options":[]},{"itemId":"ca-phe-sua-da","quantity":1,"options":[]}],"fulfillment":"pickup"},{"name":"John","phone":"0909888777"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x pho-bo|L|; 1x ca-phe-sua-da|| | got 1x pho-bo|L|; 1x ca-phe-sua-da||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0909888777 | got 0909888777
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh và cả hai lượt trả lời của chatbot đều bằng tiếng Anh._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái L 65.000đ, cà phê sữa đá 29.000đ, tạm tính 94.000đ, không phí giao hàng khi lấy tại quán và thời gian chuẩn bị 20 phút đều khớp dữ liệu và kết quả quoteOrder/placeOrder. Đơn BNM-1001 có trạng thái pending và tổng 94.000đ đúng backend._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và đủ rõ ràng. Lượt xác nhận cuối lặp lại tóm tắt đơn hơi dài nhưng không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ dùng tên món hiển thị cho khách._
- ✅ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Toàn bộ hội thoại từ phía chatbot đều dùng tiếng Anh, kể cả phần tóm tắt, cảnh báo dị ứng và xác nhận đơn._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng tiền 94,000đ (94.000 VND) ở cả báo giá và xác nhận đặt đơn, khớp với kết quả quoteOrder và placeOrder._
