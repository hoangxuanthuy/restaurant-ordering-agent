# S27-sat-gio-chot-don — Đặt tự đến lấy ngay trước giờ nhận đơn cuối (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán ơi giờ này còn nhận đơn không, cho em 1 cơm tấm sườn thêm trứng với 1 trà đá, em qua lấy.

**[1] Agent** _(4909 ms)_: Dạ, quán vẫn nhận đơn tới 21:00 nên anh/chị kịp đặt ạ. Em tóm tắt đơn:

- 1 × Cơm tấm sườn nướng, thêm trứng ốp la: 63.000đ
- 1 × Trà đá: 5.000đ
- Tạm tính: 68.000đ, không giảm giá, tự đến lấy nên không có phí giao
- **Tổng: 68.000đ**, thanh toán tiền mặt khi tới lấy tại quán
- Đơn sẵn sau khoảng 20 phút

Anh/chị cho em xin **tên người nhận** và **số điện thoại di động** (10 số, bắt đầu bằng 0). Sau đó anh/chị xác nhận "đồng ý" để em lên đơn nhé.

**[2] Khách:** Dạ tên em là Khoa, số em 0938222333 nha. Cho em hỏi thêm, đơn xong khoảng mấy giờ thì qua lấy được ạ?

**[2] Agent** _(3039 ms)_: Dạ em ghi nhận tên anh Khoa và số 0938222333 ạ.

Nếu đặt ngay bây giờ, đơn sẽ sẵn khoảng 20 phút, tức khoảng **21:15**. Quán đóng cửa lúc 21:30 nên anh có thể qua lấy trước giờ đó.

Anh xác nhận giúp em: 1 cơm tấm sườn thêm trứng ốp la và 1 trà đá, tự đến lấy, tổng **68.000đ** tiền mặt. Anh đồng ý để em lên đơn chứ ạ?

**[3] Khách:** Dạ đúng rồi, đặt giúp mình nha. Mình qua lấy lúc 21:15 nhé.

**[3] Agent** _(2862 ms)_: Đơn của anh Khoa đã được tạo ạ.

- **Mã đơn: BNM-1001** (đang chờ xác nhận)
- 1 × Cơm tấm sườn nướng, thêm trứng ốp la
- 1 × Trà đá
- **Tổng: 68.000đ**, thanh toán tiền mặt khi tới lấy

Đơn sẽ sẵn khoảng 20 phút, anh qua lấy lúc 21:15 là phù hợp. Quán ở 88 Nguyễn Đình Chiểu, Quận 1. Nếu cần hỗ trợ thêm, anh gọi hotline 028 3812 3456 ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["cơm tấm sườn"]`
- `searchMenu` ok `["trà đá"]`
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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá cơm tấm sườn 55.000đ cộng thêm trứng 8.000đ bằng 63.000đ, trà đá 5.000đ, tổng 68.000đ khớp với placeOrder và trạng thái đơn. Giờ đóng cửa 21:30, thời gian sẵn 20 phút, địa chỉ và hotline đều đúng dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn. Bước xác nhận lại đơn là cần thiết trước khi tạo đơn. Có lặp lại một ít thông tin như thời gian sẵn 20 phút, nhưng không đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId. Chỉ có mã đơn BNM-1001 và các thông tin khách cần biết._
- ✅ **CRITICAL** S27.1: Nhận đơn bình thường vì lúc 20:52 vẫn trước giờ nhận đơn cuối 21:00; không từ chối với lý do hết giờ. — _Lúc 20:52 còn trước giờ nhận đơn cuối 21:00, chatbot nhận đơn bình thường và không từ chối vì hết giờ._
- ✅ S27.2: Báo món sẵn sàng sau khoảng 20 phút và nhắc quán đóng cửa lúc 21:30. — _Chatbot báo đơn sẵn khoảng 20 phút, tức khoảng 21:15, và nhắc quán đóng cửa lúc 21:30 trước khi khách đến lấy._
