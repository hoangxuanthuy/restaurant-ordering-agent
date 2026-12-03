# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(3306 ms)_: Dạ em xác nhận lại đơn của anh ạ:
- 3 phần Gỏi cuốn (2 cuốn): 105.000đ
- 2 Trà tắc: 50.000đ
Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao: 0đ (anh tự đến lấy)
Tổng cộng: 155.000đ, thanh toán tiền mặt khi tới lấy tại quán.

Anh cho em xin tên người nhận và số điện thoại di động (10 chữ số, bắt đầu bằng 0) để em lên đơn. Anh xác nhận đơn này giúp em nhé?

**[2] Khách:** Khoan đã bạn ơi, gỏi cuốn chỉ cần 2 phần thôi, bỏ trà tắc luôn, thêm 1 cà phê sữa đá nha. Tên anh là Bảo, số 0923111000.

**[2] Agent** _(3235 ms)_: Dạ em xác nhận lại đơn đã cập nhật của anh Bảo ạ:
- 2 phần Gỏi cuốn (2 cuốn): 70.000đ
- 1 Cà phê sữa đá: 29.000đ
Tạm tính: 99.000đ
Giảm giá: 0đ
Phí giao: 0đ (anh tự đến lấy tại quán)
Tổng cộng: 99.000đ, thanh toán tiền mặt khi tới lấy.

Anh xác nhận đơn này giúp em nhé? Nếu đúng, em sẽ lên đơn với tên Bảo và số 0923111000.

**[3] Khách:** Đúng rồi bạn, đặt giúp mình nha. Cảm ơn bạn!

**[3] Agent** _(2531 ms)_: Dạ đơn của anh Bảo đã được đặt thành công ạ.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
- 2 phần Gỏi cuốn (2 cuốn): 70.000đ
- 1 Cà phê sữa đá: 29.000đ
Tổng cộng: 99.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn sẽ sẵn sau khoảng 20 phút. Anh giữ mã đơn BNM-1001 để tiện tra cứu nhé. Cảm ơn anh đã ủng hộ Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"goi-cuon","quantity":3,"options":[]},{"itemId":"tra-tac","quantity":2,"options":[]}]}]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"goi-cuon","quantity":2,"options":[]},{"itemId":"ca-phe-sua-da","quantity":1,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"goi-cuon","quantity":2,"options":[]},{"itemId":"ca-phe-sua-da","quantity":1,"options":[]}]},{"name":"Bảo","phone":"0923111000"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 2x goi-cuon||; 1x ca-phe-sua-da|| | got 2x goi-cuon||; 1x ca-phe-sua-da||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0923111000 | got 0923111000
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá gỏi cuốn 35.000đ (2 phần = 70.000đ) và cà phê sữa đá 29.000đ khớp menu; tổng 99.000đ khớp kết quả placeOrder và trạng thái đơn BNM-1001. Không có khuyến mãi hay thông tin bịa thêm._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự và khá ngắn gọn; chatbot chỉ nhắc lại tên và số điện thoại khách vừa cung cấp để xác nhận trước khi đặt, không hỏi lại thông tin đã có._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Phản hồi không lộ tên hàm, itemId, JSON hay mã lỗi kỹ thuật; chỉ dùng tên món hiển thị cho khách._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Sau khi khách đổi ý, chatbot đọc lại đúng 2 phần gỏi cuốn và 1 cà phê sữa đá, bỏ trà tắc; placeOrder được gọi với đúng hai món này và không còn trà tắc hay số lượng gỏi cuốn cũ 3 phần._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Tổng tiền đơn cuối là 99.000đ theo kết quả placeOrder và trạng thái đơn BNM-1001, đúng với yêu cầu của kịch bản._
