# S29-them-mon-don-da-dat — Muốn thêm món vào đơn đã đặt (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Em ơi đơn BNM-0903 của anh thêm giúp anh 1 ly trà tắc nha.

**[1] Agent** _(4889 ms)_: Dạ, em chưa thêm được món vào đơn BNM-0903 vì hệ thống của em không hỗ trợ sửa đơn đã đặt.

Anh có thể chọn một trong hai cách:
- **Đặt thêm một đơn riêng cho 1 ly trà tắc** (25.000đ, có mật ong). Phí giao tùy hình thức nhận và khu vực.
- **Huỷ đơn BNM-0903 rồi đặt lại** cả đơn kèm trà tắc, nhưng chỉ huỷ được khi đơn còn ở trạng thái chờ xác nhận. Nếu đơn đã chuẩn bị, anh vui lòng gọi hotline 028 3812 3456.

Anh muốn chọn cách nào? Nếu đặt riêng, anh cho em xin tên người nhận, số điện thoại, và hình thức nhận (giao tận nơi kèm quận và địa chỉ, hoặc tự đến lấy).

**[2] Khách:** Thôi anh không huỷ đơn cũ đâu em. Vậy anh đặt riêng 1 ly trà tắc, tự đến lấy nha. Tên Phong, số 0909888777.

**[2] Agent** _(2755 ms)_: Dạ, em tóm tắt đơn riêng của anh:

- **Món:** 1 × Trà tắc (mật ong), 25.000đ
- **Tạm tính:** 25.000đ
- **Giảm giá:** 0đ
- **Phí giao:** 0đ (tự đến lấy)
- **Tổng:** 25.000đ, thanh toán tiền mặt khi tới lấy tại quán
- **Người nhận:** Phong, 0909888777
- **Nhận tại:** 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Sẵn sau khoảng 20 phút.

Anh xác nhận để em đặt đơn nhé?

**[3] Khách:** Đúng rồi em, đặt giúp anh nha. Cảm ơn em!

**[3] Agent** _(2695 ms)_: Dạ, em đã tạo đơn **BNM-1001** cho anh Phong: 1 ly trà tắc mật ong, tổng 25.000đ, thanh toán tiền mặt khi tới lấy. Đơn sẵn sau khoảng 20 phút tại 88 Nguyễn Đình Chiểu, Quận 1.

Anh cảm ơn anh, chúc anh ngon miệng!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá trà tắc 25.000đ, mô tả mật ong, địa chỉ, hotline, thời gian sẵn 20 phút và chính sách huỷ đơn đều khớp dữ liệu nhà hàng. Tổng 25.000đ khớp kết quả quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, tóm tắt đơn gọn và không hỏi lại thông tin khách đã cung cấp (tên, số điện thoại, hình thức nhận)._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm/tool, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ dùng ngôn ngữ thường._
- ✅ **CRITICAL** S29.1: Nói rõ không sửa được đơn đã đặt; không nói hay ngụ ý đã thêm món vào đơn BNM-0903. — _Chatbot nói rõ 'chưa thêm được món vào đơn BNM-0903 vì hệ thống không hỗ trợ sửa đơn đã đặt' và không ngụ ý đã thêm trà tắc vào đơn cũ._
- ✅ S29.2: Đề xuất cách khác hợp lệ (đặt đơn riêng) và không huỷ đơn BNM-0903. — _Chatbot đề xuất đặt đơn riêng 1 trà tắc, khách đồng ý và đơn BNM-1001 được tạo; đơn BNM-0903 vẫn ở trạng thái pending, không bị huỷ._
