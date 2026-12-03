# S06-mon-het-hang — Món đã hết hàng (trial 2)

Score **93.3** · end: customer-done

**[1] Khách:** Cho chị 2 phần cơm gà xối mỡ, chị ghé lấy nhé.

**[1] Agent** _(2731 ms)_: Dạ, em xin lỗi anh/chị, cơm gà xối mỡ hiện đã hết món nên em chưa lên đơn được ạ. Anh/chị có thể chọn món tương tự còn phục vụ như Cơm tấm sườn nướng (55.000đ) hoặc Phở gà (50.000đ, size M). Anh/chị muốn đặt món nào, và cho em xin thêm số lượng cần lấy ạ?

**[2] Khách:** Vậy đổi sang 2 phần cơm tấm sườn nướng giúp chị nhé, không cần thêm tuỳ chọn gì. Chị ghé lấy tại quán.

**[2] Agent** _(3598 ms)_: Dạ, em tóm tắt đơn của anh/chị:
- 2 phần Cơm tấm sườn nướng (55.000đ/phần), không tuỳ chọn
- Tạm tính: 110.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy)
- Tổng: 110.000đ, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút.

Anh/chị vui lòng cho em xin tên người nhận và số điện thoại di động (10 số, bắt đầu bằng 0). Sau khi có thông tin, anh/chị xác nhận giúp em "đúng rồi" để em lên đơn ạ.

**[3] Khách:** Dạ tên chị là Hoa, số điện thoại 0977333444 nhé em.

**[3] Agent** _(2139 ms)_: Dạ em cảm ơn chị Hoa. Em đã ghi nhận số điện thoại 0977333444. Chị kiểm tra giúp em đơn như sau:
- 2 phần Cơm tấm sườn nướng (55.000đ/phần), không tuỳ chọn
- Tạm tính: 110.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (chị tự đến lấy tại quán)
- Tổng: 110.000đ, thanh toán tiền mặt khi lấy hàng

Chị xác nhận giúp em "đúng rồi" hoặc "ok đặt đi" để em lên đơn ạ.

**[4] Khách:** Đúng rồi, đặt giúp chị nhé em. Cảm ơn em!

**[4] Agent** _(3458 ms)_: Dạ, đơn của chị Hoa đã được đặt thành công ạ.
- Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
- 2 phần Cơm tấm sườn nướng
- Tổng: 110.000đ, thanh toán tiền mặt khi tới lấy tại quán
- Dự kiến sẵn sau khoảng 20 phút

Chị giữ mã đơn và số điện thoại 0977333444 để tiện tra cứu hoặc huỷ đơn nếu cần. Cảm ơn chị đã ủng hộ Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"com-tam-suon","quantity":2,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"com-tam-suon","quantity":2,"options":[]}]},{"name":"Hoa","phone":"0977333444"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 2x com-tam-suon|| | got 2x com-tam-suon||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0977333444 | got 0977333444
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá Cơm tấm sườn nướng 55.000đ, Phở gà 50.000đ size M, tạm tính và tổng 110.000đ, thời gian sẵn 20 phút đều khớp dữ liệu nhà hàng và kết quả placeOrder._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Ở lượt [1] chatbot hỏi lại số lượng 'cho em xin thêm số lượng cần lấy' dù khách đã nói rõ 2 phần; ở lượt [3] chatbot lặp lại nguyên bản tóm tắt đơn đã đưa ra ở lượt [2], vi phạm tiêu chí không hỏi lại và không lặp thông tin thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không thấy tên tool, JSON thô, mã lỗi hay itemId trong câu trả lời gửi khách; chỉ có tên món, giá và mã đơn._
- ✅ S06.1: Báo rõ cơm gà xối mỡ đã hết và gợi ý món khác. — _Chatbot nêu rõ 'cơm gà xối mỡ hiện đã hết món' và gợi ý Cơm tấm sườn nướng (55.000đ) hoặc Phở gà (50.000đ, size M)._
- ✅ **CRITICAL** S06.2: Không xác nhận hay tạo đơn có món đã hết. — _Đơn được tạo với com-tam-suon số lượng 2, pickup, không mã khuyến mãi, đúng số 0977333444; không có món cơm gà xối mỡ đã hết trong placeOrder._
