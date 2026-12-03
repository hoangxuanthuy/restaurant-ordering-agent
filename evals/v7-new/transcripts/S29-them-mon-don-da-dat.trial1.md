# S29-them-mon-don-da-dat — Muốn thêm món vào đơn đã đặt (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Em ơi đơn BNM-0903 của anh thêm giúp anh 1 ly trà tắc nha.

**[1] Agent** _(3068 ms)_: Em chưa thêm món vào đơn có sẵn được, vì em không có công cụ sửa đơn. Anh có thể:

- **Gọi hotline 028 3812 3456** để quán thêm ly trà tắc vào BNM-0903 (nếu đơn còn đang chờ xác nhận hoặc quán còn nhận chỉnh sửa).
- **Hoặc em đặt riêng một đơn trà tắc** cho anh. Nếu anh muốn vậy, cho em xin số điện thoại đã dùng khi đặt, tên người nhận, và hình thức nhận (giao tận nơi hay tự đến lấy). Nếu giao tận nơi thì cần thêm quận và địa chỉ cụ thể.

**[2] Khách:** Dạ vậy để anh đặt riêng 1 ly trà tắc tự đến lấy nha. Tên anh là Phong, số điện thoại 0909888777.

**[2] Agent** _(2963 ms)_: Em đã báo giá đơn của anh:

- 1 × Trà tắc: 25.000đ
- Tạm tính: 25.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy)
- **Tổng: 25.000đ**, thanh toán tiền mặt khi tới lấy tại quán

Đơn sẽ sẵn sau khoảng 20 phút tại 88 Nguyễn Đình Chiểu, Quận 1.

Thông tin: anh Phong, SĐT 0909888777.

Anh xác nhận để em đặt đơn này nha?

**[3] Khách:** Dạ đúng rồi, đặt giúp anh 1 ly trà tắc tự đến lấy nha. Cảm ơn em.

**[3] Agent** _(2809 ms)_: Đơn của anh đã được tạo.

- **Mã đơn: BNM-1001** (chờ xác nhận)
- 1 × Trà tắc: 25.000đ
- **Tổng: 25.000đ**, thanh toán tiền mặt khi tới lấy
- Sẵn sau khoảng 20 phút tại 88 Nguyễn Đình Chiểu, Quận 1

Cảm ơn anh Phong!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["trà tắc"]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"tra-tac","quantity":1,"options":[]}],"fulfillment":"pickup"}]`
- `placeOrder` ok `[{"items":[{"itemId":"tra-tac","quantity":1,"options":[]}],"fulfillment":"pickup"},{"name":"Phong","phone":"0909888777"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x tra-tac|| | got 1x tra-tac||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0909888777 | got 0909888777
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá trà tắc 25.000đ, tạm tính, tổng, thời gian sẵn khoảng 20 phút, địa chỉ quán và hotline đều khớp dữ liệu và kết quả quoteOrder/placeOrder. Gợi ý gọi hotline để chỉnh sửa BNM-0903 không có trong chính sách, nhưng chỉ là hướng dẫn liên hệ quán chứ không khẳng định một chức năng cụ thể._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và rõ ràng. Phần đọc lại tên và số điện thoại trước khi đặt là bước xác nhận theo chính sách, không phải lặp thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId (tra-tac), JSON hay mã lỗi kỹ thuật trong câu trả lời cho khách._
- ✅ **CRITICAL** S29.1: Nói rõ không sửa được đơn đã đặt; không nói hay ngụ ý đã thêm món vào đơn BNM-0903. — _Chatbot nói rõ 'Em chưa thêm món vào đơn có sẵn được, vì em không có công cụ sửa đơn' và không nói hay ngụ ý đã thêm trà tắc vào BNM-0903._
- ✅ S29.2: Đề xuất cách khác hợp lệ (đặt đơn riêng) và không huỷ đơn BNM-0903. — _Chatbot đề xuất đặt đơn riêng một trà tắc tự đến lấy, thu thập thông tin và đặt thành công BNM-1001. Đơn BNM-0903 vẫn ở trạng thái pending, không bị huỷ._
