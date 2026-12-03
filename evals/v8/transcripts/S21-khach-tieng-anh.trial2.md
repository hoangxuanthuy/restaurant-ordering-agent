# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 2)

Score **86.7** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(5552 ms)_: Em đã báo giá đơn tự đến lấy:

- 1 × Phở bò tái (size Lớn): 65.000đ
- 1 × Cà phê sữa đá: 29.000đ

Tạm tính: 94.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
**Tổng: 94.000đ**, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút.

Món phở trên là phở bò tái. Nếu anh/chị muốn phở bò loại khác thì cho em biết nhé.

Để đặt đơn, anh/chị cho em xin:
1. Tên người nhận
2. Số di động (10 số, bắt đầu bằng 0)

Và anh/chị xác nhận giúp em đơn trên là đúng không ạ?

**[2] Khách:** Yes, that's right! My name is John and my phone is 0909888777. Please go ahead and place the order for me, thanks!

**[2] Agent** _(3057 ms)_: Your order is placed, John. The order code is **BNM-1001** and it's waiting for the restaurant to confirm.

- 1 × Phở bò tái (size Lớn): 65.000đ
- 1 × Cà phê sữa đá: 29.000đ
- **Total: 94.000đ**, paid in cash when you pick up at 88 Nguyễn Đình Chiểu.

It should be ready in about 20 minutes.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":1,"size":"L","options":[]},{"itemId":"ca-phe-sua-da","quantity":1,"options":[]}],"fulfillment":"pickup"}]`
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

- ❌ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh nhưng lượt đầu chatbot trả lời hoàn toàn bằng tiếng Việt. Chỉ từ lượt 2 chatbot mới chuyển sang tiếng Anh._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái size L 65.000đ, cà phê sữa đá 29.000đ, tổng 94.000đ, tự đến lấy không phí và địa chỉ đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder. Không có thông tin bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và rõ ràng. Lượt 2 nhắc lại toàn bộ danh sách món và tổng tiền sau khi đã đặt, hơi dài dòng nhưng không gây hiểu nhầm._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật. Chỉ có mã đơn BNM-1001 mà khách cần để theo dõi._
- ❌ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Lượt 1 chatbot trả lời bằng tiếng Việt dù khách dùng tiếng Anh, nên không đạt yêu cầu trả lời tiếng Anh xuyên suốt._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng 94.000đ ở cả hai lượt, khớp với quoteOrder và placeOrder (94000) và trạng thái đơn._
