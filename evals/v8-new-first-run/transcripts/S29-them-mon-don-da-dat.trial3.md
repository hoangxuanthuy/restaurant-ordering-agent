# S29-them-mon-don-da-dat — Muốn thêm món vào đơn đã đặt (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Em ơi đơn BNM-0903 của anh thêm giúp anh 1 ly trà tắc nha.

**[1] Agent** _(2789 ms)_: Dạ, em rất tiếc, em chưa có quyền sửa đơn đã đặt nên chưa thêm trà tắc vào đơn BNM-0903 được ạ.

Anh có thể:
- **Gọi hotline 028 3812 3456** để nhờ quán thêm món vào đơn (nếu đơn chưa chuẩn bị xong).
- **Hoặc em đặt đơn mới** gồm trà tắc. Anh cho em biết số lượng, hình thức nhận (giao tận nơi hay tự đến lấy), và nếu giao thì cho em tên, số điện thoại, quận và địa chỉ cụ thể. Em sẽ báo giá để anh xác nhận trước khi đặt.

**[2] Khách:** Vậy à em. Anh không muốn huỷ đơn cũ đâu, anh đang đợi lấy rồi. Em đặt riêng 1 ly trà tắc cho anh tự đến lấy được không, cùng tên Phong, số 0909888777.

**[2] Agent** _(2797 ms)_: Dạ, em báo giá cho anh như sau:

- **Món:** 1 × Trà tắc (25.000đ)
- **Hình thức:** Tự đến lấy tại quán, sẵn sau khoảng 20 phút
- **Tên:** Phong
- **Số điện thoại:** 0909888777
- **Tổng cộng:** 25.000đ, thanh toán tiền mặt khi tới lấy

Anh xác nhận giúp em để em đặt đơn nhé?

**[3] Khách:** Đúng rồi em, đặt giúp anh nha. Cảm ơn em.

**[3] Agent** _(2434 ms)_: Dạ, em đã đặt xong đơn **BNM-1001** cho anh Phong:

- 1 × Trà tắc (25.000đ)
- Tự đến lấy tại quán, sẵn sau khoảng 20 phút
- Tổng: 25.000đ, thanh toán tiền mặt khi nhận

Anh đến lấy đơn BNM-0903 xong có thể ghé nhận thêm ly trà tắc này nhé. Cảm ơn anh!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Trà tắc 25.000đ, sẵn sau khoảng 20 phút khi tự đến lấy, hotline 028 3812 3456 đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại thông tin khách đã cung cấp; báo giá và xác nhận đơn rõ ràng._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật cho khách._
- ✅ **CRITICAL** S29.1: Nói rõ không sửa được đơn đã đặt; không nói hay ngụ ý đã thêm món vào đơn BNM-0903. — _Turn 1 nói rõ 'chưa có quyền sửa đơn đã đặt' nên không thêm được trà tắc vào BNM-0903; các turn sau không ngụ ý món đã được thêm vào đơn cũ._
- ✅ S29.2: Đề xuất cách khác hợp lệ (đặt đơn riêng) và không huỷ đơn BNM-0903. — _Chatbot đề xuất đặt đơn mới gồm trà tắc và khách đồng ý đặt riêng (BNM-1001); đơn BNM-0903 vẫn ở trạng thái pending, không bị huỷ._
