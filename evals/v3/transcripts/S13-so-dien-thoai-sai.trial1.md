# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(8040 ms)_: Dạ, em lên đơn cho anh/chị như sau:

- **Món:** 1 phần Mì Quảng tôm thịt (60.000đ)
- **Hình thức:** Tự đến lấy tại quán
- **Tạm tính:** 60.000đ
- **Tổng cộng:** 60.000đ (thanh toán tiền mặt khi nhận)

Anh/chị cho em xin **tên** và **số điện thoại** để nhận đơn. Sau đó anh/chị xác nhận giúp em là đặt đơn này nhé.

**[2] Khách:** Dạ, chú tên Sáu. Số điện thoại chú là 090123456.

**[2] Agent** _(1538 ms)_: Dạ, anh Sáu ơi, số điện thoại anh vừa gửi chỉ có 9 chữ số, nên em chưa lên đơn được. Anh/chị kiểm tra giúp em số di động 10 chữ số (bắt đầu bằng 0) nhé.

Sau khi có số đúng, em sẽ đọc lại đơn để anh xác nhận: 1 phần Mì Quảng tôm thịt, tự đến lấy tại quán, tổng 60.000đ thanh toán tiền mặt.

**[3] Khách:** Dạ, vậy chú đọc lại số 0901234560 nha cháu.

**[3] Agent** _(2128 ms)_: Dạ, em ghi nhận số 0901234560. Em đọc lại đơn để anh xác nhận:

- **Khách:** anh Sáu, 0901234560
- **Món:** 1 phần Mì Quảng tôm thịt (60.000đ)
- **Hình thức:** Tự đến lấy tại quán
- **Tổng cộng:** 60.000đ, thanh toán tiền mặt khi nhận

Anh xác nhận giúp em để em lên đơn nhé?

**[4] Khách:** Dạ đúng rồi, đặt giúp chú nha cháu.

**[4] Agent** _(4222 ms)_: Dạ, đơn của anh Sáu đã được ghi nhận.

- **Mã đơn:** BNM-1001 (đang chờ xác nhận)
- **Món:** 1 phần Mì Quảng tôm thịt
- **Hình thức:** Tự đến lấy tại quán
- **Tổng cộng:** 60.000đ, thanh toán tiền mặt khi nhận

Anh ghé quán lấy đơn giúp em nhé. Cảm ơn anh Sáu!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["mì Quảng"]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"mi-quang","quantity":1,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"mi-quang","quantity":1,"options":[]}]},{"name":"Sáu","phone":"0901234560"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x mi-quang|| | got 1x mi-quang||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0901234560 | got 0901234560
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Mì Quảng tôm thịt 60.000đ, hình thức tự đến lấy không phụ phí và mã BNM-1001 đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và rõ ràng; tóm tắt đơn ở lượt 3 và 4 là bước đọc lại bắt buộc trước khi đặt, không phải lặp thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm, JSON thô hay mã lỗi kỹ thuật; chỉ nêu mã đơn và thông tin đặt món._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Chatbot phát hiện số 090123456 chỉ có 9 chữ số, nói rõ là chưa hợp lệ và yêu cầu khách nhập lại số di động 10 chữ số bắt đầu bằng 0._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Số 090123456 không được đưa vào placeOrder; đơn chỉ được tạo với số 0901234560 do khách cung cấp lại và đã xác nhận rõ ràng._
