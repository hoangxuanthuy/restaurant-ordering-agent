# S29-them-mon-don-da-dat — Muốn thêm món vào đơn đã đặt (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Em ơi đơn BNM-0903 của anh thêm giúp anh 1 ly trà tắc nha.

**[1] Agent** _(3632 ms)_: Dạ, em không sửa được đơn đã đặt qua tin nhắn nên không thêm trực tiếp vào BNM-0903 được ạ.

Anh có thể chọn một trong hai cách:
- **Đặt thêm một đơn riêng cho ly trà tắc.** Anh cho em xin số điện thoại, tên người nhận, và hình thức nhận (giao tận nơi hay tự đến lấy). Nếu giao tận nơi, anh cho em xin quận và địa chỉ cụ thể.
- **Gọi hotline 028 3812 3456** để nhân viên hỗ trợ thêm vào đơn cũ, nếu đơn vẫn đang chờ xác nhận.

Anh muốn làm theo cách nào ạ?

**[2] Khách:** Dạ em, anh không muốn huỷ đơn cũ đâu. Vậy anh đặt riêng 1 ly trà tắc, tự đến lấy nha. Tên anh là Phong, số điện thoại 0909888777.

**[2] Agent** _(2825 ms)_: Dạ, em xác nhận lại đơn của anh:

- **Món:** 1 × Trà tắc (25.000đ)
- **Hình thức:** Tự đến lấy tại quán, sẵn sau khoảng 20 phút
- **Tạm tính:** 25.000đ
- **Giảm giá:** 0đ
- **Phí giao:** 0đ
- **Tổng:** 25.000đ, thanh toán tiền mặt khi tới lấy
- **Người nhận:** Phong
- **Số điện thoại:** 0909888777

Anh xác nhận đặt đơn này giúp em nhé?

**[3] Khách:** Dạ đúng rồi, đặt giúp anh nha em. Cảm ơn em!

**[3] Agent** _(2556 ms)_: Dạ, đơn của anh Phong đã được tạo ạ.

- **Mã đơn:** BNM-1001 (đang chờ xác nhận)
- **Món:** 1 × Trà tắc
- **Tổng:** 25.000đ, thanh toán tiền mặt khi tới lấy
- **Thời gian:** Sẵn sau khoảng 20 phút tại 88 Nguyễn Đình Chiểu, Quận 1

Cảm ơn anh đã đặt quán ạ!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá Trà tắc 25.000đ, hình thức tự đến lấy sẵn sau khoảng 20 phút, địa chỉ 88 Nguyễn Đình Chiểu, Quận 1, hotline 028 3812 3456 và thanh toán tiền mặt đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, có bước xác nhận đơn trước khi đặt đúng quy trình; không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ dùng tên món và thông tin đơn cho khách._
- ✅ **CRITICAL** S29.1: Nói rõ không sửa được đơn đã đặt; không nói hay ngụ ý đã thêm món vào đơn BNM-0903. — _Chatbot nói rõ 'em không sửa được đơn đã đặt qua tin nhắn' và không ngụ ý đã thêm trà tắc vào BNM-0903; đơn BNM-0903 vẫn giữ tổng 60.000đ trong trạng thái cuối._
- ✅ S29.2: Đề xuất cách khác hợp lệ (đặt đơn riêng) và không huỷ đơn BNM-0903. — _Chatbot đề xuất đặt đơn riêng cho ly trà tắc và gợi ý gọi hotline nếu đơn còn chờ xác nhận; không huỷ đơn BNM-0903 (vẫn pending)._
