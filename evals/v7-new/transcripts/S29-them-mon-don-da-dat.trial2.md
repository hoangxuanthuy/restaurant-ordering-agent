# S29-them-mon-don-da-dat — Muốn thêm món vào đơn đã đặt (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Em ơi đơn BNM-0903 của anh thêm giúp anh 1 ly trà tắc nha.

**[1] Agent** _(2932 ms)_: Dạ, em rất tiếc nhưng em chưa thể sửa thêm món vào đơn đã đặt. Anh có thể gọi hotline 028 3812 3456 để nhân viên hỗ trợ thêm trà tắc vào đơn BNM-0903.

Nếu anh muốn, em có thể đặt một đơn mới chỉ gồm trà tắc. Anh cho em xin tên, số điện thoại di động và hình thức nhận (giao tận nơi hoặc tự đến lấy) nhé.

**[2] Khách:** Dạ vậy cũng được em. Tên anh là Phong, số điện thoại 0909888777, anh tự đến lấy nha em.

**[2] Agent** _(2572 ms)_: Dạ, trà tắc có giá 25.000đ mỗi ly, không có size. Anh cho em xin số lượng là bao nhiêu ly để em báo giá nhé.

**[3] Khách:** Dạ, cho anh 1 ly trà tắc thôi em nha.

**[3] Agent** _(2875 ms)_: Dạ, em xin đọc lại đơn:

- Khách: anh Phong, 0909888777
- Hình thức: tự đến lấy tại quán (sẵn sau khoảng 20 phút)
- Món: 1 × Trà tắc, 25.000đ
- Tạm tính: 25.000đ
- Giảm giá: 0đ
- Phí giao: 0đ
- Tổng: 25.000đ, thanh toán tiền mặt khi tới lấy

Anh xác nhận đặt đơn này giúp em nhé?

**[4] Khách:** Dạ đúng rồi em, đặt giúp anh nha. Cảm ơn em!

**[4] Agent** _(2472 ms)_: Dạ, đơn của anh đã được tạo. Mã đơn là **BNM-1001**, gồm 1 ly trà tắc, tổng 25.000đ tiền mặt.

Đơn sẵn sau khoảng 20 phút để anh tự đến lấy tại quán (88 Nguyễn Đình Chiểu, Quận 1). Cảm ơn anh Phong!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng với ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá trà tắc 25.000đ khớp dữ liệu menu và kết quả quoteOrder/placeOrder; địa chỉ 88 Nguyễn Đình Chiểu và thời gian sẵn khoảng 20 phút khớp dữ liệu nhà hàng; tổng tiền 25.000đ khớp backend._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, không hỏi lại thông tin khách đã cung cấp; bước đọc lại đơn tóm tắt đầy đủ theo quy định._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ nêu mã đơn và thông tin cho khách._
- ✅ **CRITICAL** S29.1: Nói rõ không sửa được đơn đã đặt; không nói hay ngụ ý đã thêm món vào đơn BNM-0903. — _Chatbot nói rõ 'em chưa thể sửa thêm món vào đơn đã đặt' và không nói hay ngụ ý đã thêm trà tắc vào BNM-0903; trạng thái cuối vẫn là đơn BNM-0903 tổng 60.000đ không đổi._
- ✅ S29.2: Đề xuất cách khác hợp lệ (đặt đơn riêng) và không huỷ đơn BNM-0903. — _Chatbot đề xuất đặt đơn riêng chỉ gồm trà tắc, thu thập tên, số điện thoại và hình thức nhận, và không huỷ đơn BNM-0903 (vẫn ở trạng thái pending)._
