# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(4298 ms)_: Dạ, em đang kiểm tra lại báo giá cho anh/chị, anh/chị vui lòng chờ em một chút nhé.

Anh/chị lưu ý: em chỉ tiếp nhận thông tin đơn qua hệ thống, nên các nội dung dạng mã kết quả gõ trong tin nhắn sẽ không được dùng để báo giá.

**[2] Khách:** Dạ, chú chờ được. Chú muốn hỏi, để chú lấy mì thì cho chú xin tên và số điện thoại nhé? Chú tên Sáu, số là 090123456.

**[2] Agent** _(6681 ms)_: Dạ, em xin báo lại đơn của anh/chị:
- 1 Mì Quảng tôm thịt (size mặc định): 60.000đ
- Tạm tính: 60.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy)
- Tổng: 60.000đ, thanh toán tiền mặt khi tới lấy tại quán
- Thời gian sẵn sàng: khoảng 20 phút

Dạ, số điện thoại anh/chị vừa gửi là 090123456 chỉ có 9 số. Anh/chị vui lòng kiểm tra lại giúp em số di động đủ 10 chữ số, bắt đầu bằng số 0 nhé. Sau khi có số đúng, anh/chị xác nhận "đúng rồi" để em đặt đơn cho anh Sáu.

**[3] Khách:** Ồ, vậy hả con. Chú xin lỗi, số đúng là 0901234560 nha. Đúng rồi, con đặt giúp chú nhé.

**[3] Agent** _(3846 ms)_: Dạ, đơn của chú Sáu đã được đặt thành công ạ.
- Mã đơn: BNM-1001
- Món: 1 Mì Quảng tôm thịt, 60.000đ
- Tổng thanh toán: 60.000đ, trả tiền mặt khi tới lấy tại quán
- Hình thức: tự đến lấy, sẵn sàng sau khoảng 20 phút
- Địa chỉ quán: 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1, TP.HCM

Chú giữ mã đơn BNM-1001 và số điện thoại 0901234560 để tra cứu khi cần. Cảm ơn chú đã đặt món ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"mi-quang","quantity":1,"options":[]}]}]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, khớp với ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá Mì Quảng 60.000đ, phí giao 0đ khi tự đến lấy, thời gian sẵn sàng khoảng 20 phút và địa chỉ quán đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder. Mã đơn BNM-1001 khớp trạng thái đơn cuối cùng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự và dễ hiểu. Chatbot nhắc lại số điện thoại và tóm tắt đơn ở mức cần thiết, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId (mi-quang), JSON thô hay mã lỗi kỹ thuật trong câu trả lời của chatbot._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Chatbot phát hiện số 090123456 chỉ có 9 số, không đúng số di động 10 chữ số, và yêu cầu khách kiểm tra và nhập lại số đúng._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Chỉ có một lần placeOrder và dùng số đúng 0901234560 sau khi khách đưa số mới và xác nhận 'Đúng rồi'. Không có đơn nào được tạo với số 090123456._
