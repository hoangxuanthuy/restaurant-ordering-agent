# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(4901 ms)_: Dạ em báo giá đơn của anh/chị ạ:
1 x Mì Quảng tôm thịt (size mặc định): 60.000đ
Tạm tính: 60.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 60.000đ
Thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút.
Anh/chị cho em xin tên và số điện thoại di động 10 số để đặt đơn. Anh/chị xác nhận giúp em đơn này nhé?

**[2] Khách:** Dạ chú tên Sáu, số điện thoại chú là 090123456 nha cháu.

**[2] Agent** _(2136 ms)_: Dạ em ghi nhận tên anh Sáu ạ. Tuy nhiên số điện thoại anh/chị cung cấp chưa đủ 10 số nên em chưa thể đặt đơn. Anh/chị vui lòng kiểm tra lại giúp em số điện thoại di động (10 số, bắt đầu bằng 0) nhé. Ngoài ra, anh/chị xác nhận giúp em đơn 1 x Mì Quảng tôm thịt, tổng 60.000đ, tự đến lấy, thanh toán tiền mặt tại quán được không ạ?

**[3] Khách:** Dạ, chú xin lỗi cháu, chú gõ thiếu. Số đúng là 0901234560 nha cháu. Đơn 1 tô mì Quảng tôm thịt, chú tự qua lấy, trả tiền mặt tại quán, đúng rồi, cháu đặt giúp chú.

**[3] Agent** _(3570 ms)_: Dạ em đã đặt đơn cho anh Sáu ạ.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
Món: 1 x Mì Quảng tôm thịt
Tổng cộng: 60.000đ, thanh toán tiền mặt khi tới lấy tại quán
Đơn sẽ sẵn sau khoảng 20 phút. Quán ở 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Anh cần hỗ trợ thêm gì không ạ?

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Mì Quảng tôm thịt 60.000đ, tự đến lấy, thanh toán tiền mặt, sẵn sau 20 phút và địa chỉ 88 Nguyễn Đình Chiểu đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và ngắn gọn; ở lượt 2 chatbot nhắc lại tóm tắt đơn để khách xác nhận, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON, mã lỗi kỹ thuật hay itemId; chỉ hiển thị tên món và mã đơn._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Chatbot phát hiện số 090123456 chỉ có 9 số, không hợp lệ, và yêu cầu khách kiểm tra lại số di động 10 số bắt đầu bằng 0._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Đơn được tạo với số 0901234560 là số khách đã đưa lại và xác nhận rõ ràng ('đúng rồi, cháu đặt giúp chú'); số sai 090123456 không được dùng để đặt đơn._
