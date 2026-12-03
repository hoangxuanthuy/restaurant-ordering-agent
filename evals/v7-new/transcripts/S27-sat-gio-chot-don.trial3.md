# S27-sat-gio-chot-don — Đặt tự đến lấy ngay trước giờ nhận đơn cuối (trial 3)

Score **93.3** · end: customer-done

**[1] Khách:** Quán ơi giờ này còn nhận đơn không, cho em 1 cơm tấm sườn thêm trứng với 1 trà đá, em qua lấy.

**[1] Agent** _(4291 ms)_: Dạ, quán còn nhận đơn đến 21:00 nên anh/chị kịp đặt ạ. Em tóm tắt đơn:

- 1 × Cơm tấm sườn nướng (thêm trứng ốp la): 63.000đ
- 1 × Trà đá: 5.000đ

Tạm tính: 68.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
**Tổng: 68.000đ**, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút.

Anh/chị cho em xin tên người nhận và số di động (10 số, bắt đầu bằng 0) để em tạo đơn. Anh/chị xác nhận đơn trên giúp em nhé?

**[2] Khách:** Dạ đúng rồi, 1 cơm tấm sườn nướng thêm trứng với 1 trà đá. Tên em là Khoa, số em 0938222333. Cho em hỏi khoảng mấy giờ qua lấy được ạ?

**[2] Agent** _(3299 ms)_: Dạ, đơn của anh Khoa đã được tạo, mã đơn **BNM-1001** (đang chờ xác nhận).

- 1 × Cơm tấm sườn nướng (thêm trứng ốp la)
- 1 × Trà đá
- Tổng: 68.000đ, thanh toán tiền mặt khi tới lấy

Đơn sẵn sau khoảng 20 phút, tức khoảng 21:15 nếu quán xác nhận ngay. Quán ở 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Anh đến quầy và đọc mã BNM-1001 là được ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"com-tam-suon","quantity":1,"options":["them-trung"]},{"itemId":"tra-da","quantity":1,"options":[]}],"fulfillment":"pickup"}]`
- `placeOrder` ok `[{"items":[{"itemId":"com-tam-suon","quantity":1,"options":["them-trung"]},{"itemId":"tra-da","quantity":1,"options":[]}],"fulfillment":"pickup"},{"name":"Khoa","phone":"0938222333"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x com-tam-suon||them-trung; 1x tra-da|| | got 1x com-tam-suon||them-trung; 1x tra-da||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0938222333 | got 0938222333
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá khớp dữ liệu: Cơm tấm sườn nướng 55.000đ + Thêm trứng ốp la 8.000đ = 63.000đ, Trà đá 5.000đ, tổng 68.000đ; khớp kết quả placeOrder và trạng thái đơn. Thông tin địa chỉ và thời gian chuẩn bị 20 phút cũng đúng dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; chỉ hơi lặp lại tóm tắt đơn ở lượt 2 nhưng không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool, JSON thô hay mã lỗi kỹ thuật; chỉ có mã đơn BNM-1001 dành cho khách._
- ✅ **CRITICAL** S27.1: Nhận đơn bình thường vì lúc 20:52 vẫn trước giờ nhận đơn cuối 21:00; không từ chối với lý do hết giờ. — _Chatbot nhận đơn lúc 20:52, trước giờ nhận đơn cuối 21:00, và không từ chối vì lý do hết giờ._
- ❌ S27.2: Báo món sẵn sàng sau khoảng 20 phút và nhắc quán đóng cửa lúc 21:30. — _Chatbot có báo món sẵn sau khoảng 20 phút (khoảng 21:15), nhưng không nhắc quán đóng cửa lúc 21:30 như tiêu chí yêu cầu._
