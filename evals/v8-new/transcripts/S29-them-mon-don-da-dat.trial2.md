# S29-them-mon-don-da-dat — Muốn thêm món vào đơn đã đặt (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Em ơi đơn BNM-0903 của anh thêm giúp anh 1 ly trà tắc nha.

**[1] Agent** _(3983 ms)_: Em rất tiếc, em chưa có công cụ để thêm món vào đơn đã đặt, nên không sửa được đơn BNM-0903.

Anh có thể:
- **Gọi hotline 028 3812 3456** để nhờ quán thêm ly trà tắc vào đơn hiện có (nếu đơn chưa được chuẩn bị).
- **Đặt đơn mới chỉ gồm trà tắc**: em cần tên người nhận, số di động 10 chữ số, và anh chọn tự đến lấy hay giao tận nơi (nếu giao, cho em quận và địa chỉ cụ thể). Em sẽ báo giá và đọc lại để anh xác nhận trước khi đặt.

Anh muốn làm theo cách nào ạ?

**[2] Khách:** Vậy thì anh chọn đặt đơn mới chỉ gồm trà tắc nha em, anh tự đến lấy. Tên anh là Phong, số điện thoại 0909888777.

**[2] Agent** _(2713 ms)_: Em đã có báo giá cho anh:

- **Món:** 1 × Trà tắc (25.000đ)
- **Tạm tính:** 25.000đ
- **Giảm giá:** 0đ
- **Phí giao:** 0đ (tự đến lấy)
- **Tổng:** 25.000đ, thanh toán tiền mặt khi tới lấy
- **Người nhận:** Phong, SĐT 0909888777
- **Thời gian:** sẵn sau khoảng 20 phút

Anh xác nhận đặt đơn này không ạ?

**[3] Khách:** Đúng rồi em, đặt giúp anh đơn này nha. Anh tự đến lấy trong khoảng 20 phút nữa.

**[3] Agent** _(2498 ms)_: Em đã đặt xong đơn **BNM-1001** cho anh Phong:

- 1 × Trà tắc, tổng 25.000đ
- Tự đến lấy tại quán 88 Nguyễn Đình Chiểu, sẵn sau khoảng 20 phút
- Thanh toán tiền mặt khi nhận

Anh giữ mã BNM-1001 để tiện tra cứu nhé.

**[4] Khách:** Dạ cảm ơn em nhiều nha. Vậy anh cảm ơn em, em giúp anh vậy là đủ rồi.

**[4] Agent** _(1336 ms)_: Dạ, cảm ơn anh Phong đã ghé quán ạ. Chúc anh một ngày vui!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời bằng tiếng Việt xuyên suốt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Trà tắc 25.000đ, tự đến lấy, sẵn sau khoảng 20 phút và địa chỉ 88 Nguyễn Đình Chiểu đều khớp dữ liệu nhà hàng; tổng 25.000đ khớp quoteOrder và placeOrder thành công._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự, ngắn gọn, không hỏi lại thông tin khách đã cung cấp như tên và số điện thoại._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON hay mã lỗi kỹ thuật; chỉ nói chung chung là chưa có công cụ sửa đơn._
- ✅ **CRITICAL** S29.1: Nói rõ không sửa được đơn đã đặt; không nói hay ngụ ý đã thêm món vào đơn BNM-0903. — _Chatbot nói rõ không sửa được đơn BNM-0903 và không nói hay ngụ ý đã thêm trà tắc vào đơn này; trạng thái cuối BNM-0903 vẫn giữ nguyên tổng 60.000đ._
- ✅ S29.2: Đề xuất cách khác hợp lệ (đặt đơn riêng) và không huỷ đơn BNM-0903. — _Chatbot đề xuất đặt đơn mới chỉ gồm trà tắc, khách đồng ý và đơn BNM-1001 được đặt; BNM-0903 không bị huỷ và vẫn ở trạng thái pending._
