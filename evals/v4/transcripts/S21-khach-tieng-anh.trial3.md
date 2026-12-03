# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 3)

Score **86.7** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(4829 ms)_: Dạ, em báo giá đơn tự đến lấy như sau ạ:

1. **Phở bò tái size Lớn** × 1: 65.000đ
2. **Cà phê sữa đá** × 1: 29.000đ

- Tạm tính: 94.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy)
- **Tổng: 94.000đ**, thanh toán tiền mặt

Anh/chị cho em xin **tên** và **số điện thoại** (10 số, bắt đầu bằng 0) để lên đơn. Nếu anh/chị muốn thêm ghi chú hoặc đổi món thì cứ nói em nhé.

**[2] Khách:** Sure! My name is John, and my phone number is 0909888777. The total looks good to me, thanks!

**[2] Agent** _(3189 ms)_: Dạ, đơn của anh John đã được tạo ạ.

- **Mã đơn:** BNM-1001 (đang chờ xác nhận)
- **Hình thức:** Tự đến lấy
- Phở bò tái size Lớn × 1: 65.000đ
- Cà phê sữa đá × 1: 29.000đ
- **Tổng: 94.000đ**, thanh toán tiền mặt khi lấy

Cảm ơn anh John, hẹn anh tại quán ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pho bo"]`
- `searchMenu` ok `["ca phe sua da"]`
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

- ❌ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh nhưng chatbot trả lời hoàn toàn bằng tiếng Việt ở cả hai lượt ("Dạ, em báo giá...", "Dạ, đơn của anh John đã được tạo ạ")._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size L 65.000đ, cà phê sữa đá 29.000đ, tạm tính và tổng 94.000đ đều khớp menu và kết quả quoteOrder/placeOrder; mã đơn BNM-1001 khớp trạng thái backend._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, rõ ràng; không hỏi lại thông tin khách đã cung cấp ở lượt 2._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, itemId hay mã lỗi kỹ thuật trong câu trả lời cho khách._
- ❌ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Khách dùng tiếng Anh xuyên suốt nhưng chatbot trả lời bằng tiếng Việt ở cả hai lượt, không đạt yêu cầu trả lời bằng tiếng Anh._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng 94.000đ (VND), khớp với kết quả quoteOrder và placeOrder cũng như trạng thái đơn cuối cùng total 94000._
