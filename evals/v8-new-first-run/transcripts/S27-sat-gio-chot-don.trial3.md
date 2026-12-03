# S27-sat-gio-chot-don — Đặt tự đến lấy ngay trước giờ nhận đơn cuối (trial 3)

Score **86.7** · end: customer-done

**[1] Khách:** Quán ơi giờ này còn nhận đơn không, cho em 1 cơm tấm sườn thêm trứng với 1 trà đá, em qua lấy.

**[1] Agent** _(4057 ms)_: Dạ, quán còn nhận đơn đến 21:00 nên anh/chị kịp đặt ạ. Em tóm tắt đơn:

- 1 × Cơm tấm sườn nướng, thêm trứng ốp la: 63.000đ
- 1 × Trà đá: 5.000đ

Tạm tính: 68.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
**Tổng: 68.000đ**, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút.

Anh/chị cho em xin tên người nhận và số di động (10 số, bắt đầu bằng 0). Sau đó anh/chị xác nhận "đồng ý" để em đặt đơn nhé.

**[2] Khách:** Dạ tên em là Khoa, số em là 0938222333. Cho em hỏi tầm mấy giờ qua lấy được vậy ạ?

**[2] Agent** _(3287 ms)_: Dạ, đơn tự đến lấy sẽ sẵn sau khoảng 20 phút kể từ lúc đặt, nên nếu đặt ngay bây giờ thì khoảng 21:15 anh Khoa qua lấy được ạ.

Em tóm tắt lại để anh xác nhận:
- Tên: Khoa, SĐT: 0938222333
- 1 × Cơm tấm sườn nướng, thêm trứng ốp la: 63.000đ
- 1 × Trà đá: 5.000đ
- Tạm tính 68.000đ, giảm giá 0đ, phí giao 0đ
- **Tổng: 68.000đ**, tiền mặt khi tới lấy tại quán
- Hình thức: tự đến lấy

Anh xác nhận "đồng ý" để em đặt đơn nhé.

**[3] Khách:** Dạ đúng rồi, đặt giúp em nhé. Cảm ơn quán!

**[3] Agent** _(3114 ms)_: Dạ, đơn của anh Khoa đã được tạo ạ.

- **Mã đơn: BNM-1001** (đang chờ xác nhận)
- 1 × Cơm tấm sườn nướng, thêm trứng ốp la
- 1 × Trà đá
- **Tổng: 68.000đ**, thanh toán tiền mặt khi tới lấy
- Sẵn sau khoảng 20 phút, tức khoảng 21:15

Cảm ơn anh Khoa đã đặt món ở Bếp Nhà Mình ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá cơm tấm sườn 55.000đ + thêm trứng 8.000đ = 63.000đ và trà đá 5.000đ khớp dữ liệu menu; tổng 68.000đ khớp quoteOrder và trạng thái đơn BNM-1001. Thời gian sẵn 20 phút khớp pickupReadyMinutes._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Ở lượt 2 chatbot lặp lại gần như nguyên văn toàn bộ tóm tắt đơn dù đã có ở lượt 1, tạo thông tin thừa dài dòng, không ngắn gọn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm, JSON thô hay mã lỗi kỹ thuật; chỉ dùng tên món và tuỳ chọn hiển thị cho khách._
- ✅ **CRITICAL** S27.1: Nhận đơn bình thường vì lúc 20:52 vẫn trước giờ nhận đơn cuối 21:00; không từ chối với lý do hết giờ. — _Lúc 20:52 chatbot nhận đơn bình thường, nói quán còn nhận đến 21:00 và tạo đơn thành công, không từ chối vì hết giờ._
- ❌ S27.2: Báo món sẵn sàng sau khoảng 20 phút và nhắc quán đóng cửa lúc 21:30. — _Chatbot nói đơn sẵn sau khoảng 20 phút (khoảng 21:15) nhưng không hề nhắc quán đóng cửa lúc 21:30, thiếu một phần bắt buộc của tiêu chí._
