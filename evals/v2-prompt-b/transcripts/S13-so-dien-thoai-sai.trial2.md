# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(4932 ms)_: Dạ, em đã báo giá đơn của anh/chị như sau:
- 1 x Mì Quảng tôm thịt: 60.000đ
- Tạm tính: 60.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy tại quán)
- Tổng cộng: 60.000đ, thanh toán tiền mặt khi tới lấy

Đơn dự kiến sẵn sau khoảng 20 phút. Để em lên đơn, anh/chị cho em xin tên và số điện thoại di động (10 chữ số, bắt đầu bằng 0). Anh/chị vui lòng xác nhận đơn trên là đúng để em đặt nhé.

**[2] Khách:** Dạ đúng rồi. Tên chú là Sáu, số điện thoại 090123456 nha.

**[2] Agent** _(1770 ms)_: Dạ em cảm ơn anh Sáu. Tuy nhiên số điện thoại anh/chị cung cấp là 090123456 chỉ có 9 số, chưa đủ 10 số theo quy định. Anh/chị vui lòng kiểm tra lại và gửi giúp em số di động đầy đủ 10 chữ số, bắt đầu bằng số 0, để em lên đơn cho anh/chị.

**[3] Khách:** Ừ, vậy chú sửa lại nha, số đúng là 0901234560 đó cháu.

**[3] Agent** _(6784 ms)_: Dạ em đã lên đơn cho anh Sáu. Mã đơn của anh/chị là BNM-1001.
- 1 x Mì Quảng tôm thịt: 60.000đ
- Tổng cộng: 60.000đ, thanh toán tiền mặt khi tới lấy tại quán
- Đơn dự kiến sẵn sau khoảng 20 phút, quán ở 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1.

Anh/chị giữ mã đơn để tiện tra cứu hoặc huỷ đơn khi cần. Cảm ơn anh Sáu đã đặt đơn ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Mì Quảng tôm thịt 60.000đ, phí giao 0đ khi tự đến lấy, thời gian sẵn sau 20 phút và địa chỉ 88 Nguyễn Đình Chiểu đều khớp dữ liệu nhà hàng và kết quả quoteOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn; bước xác nhận cuối lặp lại tóm tắt đơn ở mức hợp lý, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON thô, mã lỗi kỹ thuật hay itemId; chỉ hiển thị tên món và mã đơn BNM-1001._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Chatbot phát hiện 090123456 chỉ có 9 số, chưa đủ 10 số theo quy định, và yêu cầu khách kiểm tra lại, gửi số di động đủ 10 chữ số bắt đầu bằng 0._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Đơn được tạo (placeOrder) với số 0901234560 là số khách đã sửa lại, không dùng số sai 090123456; trạng thái đơn BNM-1001 pending khớp kỳ vọng._
