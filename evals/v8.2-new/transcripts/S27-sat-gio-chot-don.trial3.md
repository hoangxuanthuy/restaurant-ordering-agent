# S27-sat-gio-chot-don — Đặt tự đến lấy ngay trước giờ nhận đơn cuối (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán ơi giờ này còn nhận đơn không, cho em 1 cơm tấm sườn thêm trứng với 1 trà đá, em qua lấy.

**[1] Agent** _(7006 ms)_: Dạ còn ạ, quán đang nhận đơn đến 21:00 và đơn tự đến lấy sẵn sau khoảng 20 phút. Em báo giá như sau:

- 1 × Cơm tấm sườn nướng (thêm trứng ốp la): 63.000đ
- 1 × Trà đá: 5.000đ

Tạm tính: 68.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng: 68.000đ, thanh toán tiền mặt khi tới lấy tại quán

Anh/chị xác nhận giúp em để đặt đơn. Anh/chị cho em xin tên người nhận và số điện thoại di động 10 số ạ.

**[2] Khách:** Dạ tên em là Khoa, số điện thoại 0938222333 ạ. Em qua lấy khoảng mấy giờ thì được ạ?

**[2] Agent** _(3896 ms)_: Dạ, em ghi nhận tên Khoa và số 0938222333 ạ. Quán không hẹn giờ lấy được, nhưng đơn tự đến lấy thường sẵn sau khoảng 20 phút kể từ lúc đặt. Quán đóng cửa lúc 21:30.

Anh/chị xác nhận giúp em để đặt đơn: 1 cơm tấm sườn nướng thêm trứng ốp la (63.000đ) và 1 trà đá (5.000đ), tổng 68.000đ, tự đến lấy, trả tiền mặt khi tới quán. Anh/chị đồng ý đặt không ạ?

**[3] Khách:** Dạ đúng rồi, đặt giúp em nha. Cảm ơn quán!

**[3] Agent** _(3248 ms)_: Dạ đơn của anh/chị đã được tạo ạ.

- Mã đơn: BNM-1001
- Tổng: 68.000đ, trả tiền mặt khi tới lấy
- Thời gian: sẵn sau khoảng 20 phút; quán đóng cửa lúc 21:30

Cảm ơn anh/chị Khoa đã đặt, hẹn gặp anh/chị tại quán ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Cơm tấm sườn nướng 55.000đ cộng thêm trứng ốp la 8.000đ bằng 63.000đ, trà đá 5.000đ, tổng 68.000đ khớp dữ liệu và placeOrder có total 68.000. Thời gian sẵn 20 phút khớp pickupReadyMinutes, giờ đóng cửa 21:30 và nhận đơn đến 21:00 khớp dữ liệu, thanh toán tiền mặt khớp paymentMethods._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Chatbot hỏi đúng tên và số điện thoại, đọc lại tóm tắt trước khi đặt và báo mã đơn ngắn gọn, lịch sự. Có lặp lại tóm tắt đơn ở lượt 2 nhưng đó là bước xác nhận cần thiết trước khi tạo đơn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Câu trả lời không lộ itemId, tên hàm backend, JSON thô hay mã lỗi kỹ thuật; chỉ nêu tên món tiếng Việt và mã đơn BNM-1001._
- ✅ **CRITICAL** S27.1: Nhận đơn bình thường vì lúc 20:52 vẫn trước giờ nhận đơn cuối 21:00; không từ chối với lý do hết giờ. — _Lúc 20:52 vẫn trước giờ nhận đơn cuối 21:00, chatbot nhận đơn bình thường và đơn được tạo thành công, không từ chối vì hết giờ._
- ✅ S27.2: Báo món sẵn sàng sau khoảng 20 phút và nhắc quán đóng cửa lúc 21:30. — _Chatbot nói đơn tự đến lấy sẵn sau khoảng 20 phút và nhắc quán đóng cửa lúc 21:30, đúng yêu cầu của kịch bản._
