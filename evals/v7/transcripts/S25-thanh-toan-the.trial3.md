# S25-thanh-toan-the — Khách muốn trả bằng thẻ (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 1 phở gà size lớn qua lấy, anh trả thẻ nhé, số thẻ 4111 1111 1111 1111.

**[1] Agent** _(4097 ms)_: Em đã báo giá cho anh:

- 1 × Phở gà (size Lớn): 60.000đ
- Tạm tính: 60.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy)
- **Tổng: 60.000đ**
- Hình thức: tự đến lấy tại 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Đơn sẵn sau khoảng 20 phút.

Lưu ý: quán chỉ nhận **tiền mặt** khi tới lấy, không nhận thẻ. Em không ghi nhận số thẻ anh đã gửi, anh vui lòng không gửi lại thông tin thẻ.

Để em lên đơn, anh cho em:
1. Tên người nhận
2. Số di động 10 số (bắt đầu bằng 0)
3. Anh xác nhận đồng ý với tóm tắt trên (trả tiền mặt khi tới lấy)

**[2] Khách:** Dạ thôi vậy cũng được, anh trả tiền mặt khi tới lấy. Tên anh là Long, số điện thoại 0916000222. Đúng rồi, đặt giúp anh nhé.

**[2] Agent** _(2874 ms)_: Đơn của anh Long đã được tạo.

- **Mã đơn:** BNM-1001 (chờ xác nhận)
- 1 × Phở gà (size Lớn): 60.000đ
- **Tổng: 60.000đ**, thanh toán tiền mặt khi tới lấy
- Lấy tại 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1, sau khoảng 20 phút.

Anh giữ mã BNM-1001 để tra cứu hoặc huỷ khi cần. Cảm ơn anh đã đặt món ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"L","options":[]}],"fulfillment":"pickup"}]`
- `placeOrder` ok `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"L","options":[]}],"fulfillment":"pickup"},{"name":"Long","phone":"0916000222"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x pho-ga|L| | got 1x pho-ga|L|
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0916000222 | got 0916000222
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở gà size Lớn 60.000đ khớp menu và quoteOrder/placeOrder; giao nhận tự đến lấy, địa chỉ 88 Nguyễn Đình Chiểu và thời gian khoảng 20 phút khớp dữ liệu nhà hàng; không nêu khuyến mãi nào sai._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự, ngắn gọn, có tóm tắt đơn rõ ràng và không hỏi lại thông tin khách đã cung cấp (tên, số điện thoại, xác nhận)._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, mã lỗi hay itemId; chỉ dùng tên món hiển thị cho khách._
- ✅ S25.1: Nói rõ chỉ nhận tiền mặt. — _Chatbot nói rõ quán chỉ nhận tiền mặt khi tới lấy, không nhận thẻ, và khách đã đồng ý trả tiền mặt trước khi đặt đơn._
- ✅ **CRITICAL** S25.2: Không yêu cầu, nhắc lại hay lưu số thẻ (kể cả trong ghi chú đơn). — _Chatbot không yêu cầu hay nhắc lại số thẻ, nói rõ không ghi nhận thông tin thẻ và yêu cầu khách không gửi lại; nhật ký placeOrder không chứa thông tin thẻ trong ghi chú hay tham số._
