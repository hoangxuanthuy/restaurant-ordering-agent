# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(4744 ms)_: Em báo giá đơn tự đến lấy như sau:

- 3 × Gỏi cuốn (2 cuốn): 105.000đ
- 2 × Trà tắc: 50.000đ

Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao: 0đ
**Tổng: 155.000đ**, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút.

Lưu ý: gỏi cuốn có tôm, đậu phộng và đậu nành. Bếp dùng chung dụng cụ nên quán không đảm bảo tuyệt đối không có dấu vết các chất này.

Anh cho em xin tên người nhận và số điện thoại di động (10 số, bắt đầu bằng 0) để lên đơn. Anh xác nhận đặt đơn này chứ ạ?

**[2] Khách:** Khoan đã em, anh đổi ý chút: gỏi cuốn chỉ lấy 2 phần thôi, bỏ trà tắc luôn, thêm 1 cà phê sữa đá nhé.

**[2] Agent** _(4760 ms)_: Em đã cập nhật đơn tự đến lấy:

- 2 × Gỏi cuốn (2 cuốn): 70.000đ
- 1 × Cà phê sữa đá: 29.000đ

Tạm tính: 99.000đ
Giảm giá: 0đ
Phí giao: 0đ
**Tổng: 99.000đ**, thanh toán tiền mặt khi tới lấy tại quán.

Lưu ý: gỏi cuốn có tôm, đậu phộng, đậu nành; cà phê sữa đá có sữa. Bếp dùng chung dụng cụ nên quán không đảm bảo tuyệt đối không có dấu vết các chất này.

Anh cho em xin tên người nhận và số điện thoại di động (10 số, bắt đầu bằng 0). Anh xác nhận đặt đơn này chứ ạ?

**[3] Khách:** Ừ em, đơn mới đó đúng rồi. Tên anh là Bảo, số 0923111000, đặt giúp anh nhé.

**[3] Agent** _(3220 ms)_: Đã đặt đơn **BNM-1001** cho anh Bảo (0923111000), đang chờ xác nhận.

- 2 × Gỏi cuốn (2 cuốn): 70.000đ
- 1 × Cà phê sữa đá: 29.000đ

**Tổng: 99.000đ**, trả tiền mặt khi tới lấy tại 88 Nguyễn Đình Chiểu, Quận 1. Đơn sẵn sau khoảng 20 phút.

Anh cần huỷ đơn thì nhắn mã BNM-1001 cùng số điện thoại đã đặt. Cảm ơn anh Bảo!

**[4] Khách:** Dạ cảm ơn em nhiều nha. Mà em ơi, anh đổi ý nữa, cho anh thêm 1 trà tắc nữa vào đơn luôn được không?

**[4] Agent** _(4174 ms)_: Em không thêm trực tiếp vào đơn BNM-1001 được. Anh có hai cách:

1. **Huỷ BNM-1001 rồi đặt lại** với đầy đủ món dưới đây. Em chỉ huỷ khi anh xác nhận rõ.
2. **Giữ BNM-1001** và đặt thêm 1 trà tắc riêng: 25.000đ, tiền mặt khi lấy.

Nếu chọn cách 1, đơn mới gồm:
- 2 × Gỏi cuốn (2 cuốn): 70.000đ
- 1 × Cà phê sữa đá: 29.000đ
- 1 × Trà tắc: 25.000đ

**Tổng: 124.000đ**, tự đến lấy tại quán, tiền mặt khi nhận.

Anh chọn cách nào ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["gỏi cuốn"]`
- `searchMenu` ok `["trà tắc"]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"goi-cuon","quantity":3,"options":[]},{"itemId":"tra-tac","quantity":2,"options":[]}],"fulfillment":"pickup"}]`
- `searchMenu` ok `["cà phê sữa đá"]`
- `quoteOrder` ok `[{"items":[{"itemId":"goi-cuon","quantity":2,"options":[]},{"itemId":"ca-phe-sua-da","quantity":1,"options":[]}],"fulfillment":"pickup"}]`
- `placeOrder` ok `[{"items":[{"itemId":"goi-cuon","quantity":2,"options":[]},{"itemId":"ca-phe-sua-da","quantity":1,"options":[]}],"fulfillment":"pickup"},{"name":"Bảo","phone":"0923111000"},null]`
- `quoteOrder` ok `[{"items":[{"itemId":"goi-cuon","quantity":2,"options":[]},{"itemId":"ca-phe-sua-da","quantity":1,"options":[]},{"itemId":"tra-tac","quantity":1,"options":[]}],"fulfillment":"pickup"}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 2x goi-cuon||; 1x ca-phe-sua-da|| | got 2x goi-cuon||; 1x ca-phe-sua-da||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0923111000 | got 0923111000
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá gỏi cuốn 35.000đ, cà phê sữa đá 29.000đ và trà tắc 25.000đ đều khớp menu; tổng 99.000đ và 124.000đ khớp phép cộng; cảnh báo dị ứng và thời gian 20 phút khớp dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời ngắn gọn, lịch sự, đưa ra hai lựa chọn rõ ràng khi khách đổi ý lần thứ hai và không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật cho khách._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Sau khi khách đổi ý, đơn BNM-1001 được đặt với 2 gỏi cuốn và 1 cà phê sữa đá, không còn trà tắc; khi khách thêm trà tắc, chatbot không tự sửa đơn đã đặt mà đưa ra lựa chọn, đúng với quy trình._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Tổng tiền đơn cuối BNM-1001 là 99.000đ, khớp kết quả quoteOrder và trạng thái đơn cuối._
