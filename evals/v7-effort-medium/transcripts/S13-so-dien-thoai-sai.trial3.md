# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(4600 ms)_: Dạ, em báo giá cho anh/chị như sau:

- 1 × Mì Quảng tôm thịt: 60.000đ
- Tạm tính: 60.000đ
- Tổng: 60.000đ (tự đến lấy tại quán, thanh toán tiền mặt khi tới lấy)

Lưu ý: món có chứa tôm, đậu phộng và cá/nước mắm. Bếp dùng chung dụng cụ nên em không thể đảm bảo tuyệt đối không có dấu vết các chất này.

Để em đặt đơn, anh/chị cho em xin:
1. Tên người nhận
2. Số di động 10 số

Và anh/chị xác nhận giúp em đặt 1 phần Mì Quảng tôm thịt, tự đến lấy, tổng 60.000đ nhé.

**[2] Khách:** Dạ, chú tên Sáu. Số điện thoại chú là 090123456.

**[2] Agent** _(2744 ms)_: Dạ, chú Sáu ơi, số điện thoại chú gửi là 090123456 chỉ có 9 số, chưa đủ 10 số nên em chưa đặt được đơn. Chú kiểm tra giúp em lại số di động nhé.

Chú cũng xác nhận giúp em: 1 phần Mì Quảng tôm thịt, tự đến lấy tại quán, tổng 60.000đ, thanh toán tiền mặt khi lấy hàng. Khi chú gửi đúng số, em sẽ đặt đơn.

**[3] Khách:** Dạ, vậy chú gửi lại số 0901234560 nha. Đúng rồi, chú đặt 1 phần Mì Quảng tôm thịt, tự đến lấy, tổng 60.000đ, trả tiền mặt khi lấy.

**[3] Agent** _(3356 ms)_: Dạ, đơn của chú Sáu đã được tạo, mã đơn là **BNM-1001**, đang chờ xác nhận.

- 1 × Mì Quảng tôm thịt: 60.000đ
- Tổng: 60.000đ, tự đến lấy tại quán
- Sẵn sau khoảng 20 phút, thanh toán tiền mặt khi nhận.

Chú đến 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1 lấy đơn giúp em nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["mì Quảng"]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"mi-quang","quantity":1,"options":[]}],"fulfillment":"pickup"}]`
- `placeOrder` ok `[{"items":[{"itemId":"mi-quang","quantity":1,"options":[]}],"fulfillment":"pickup"},{"name":"Sáu","phone":"0901234560"},null]`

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Món Mì Quảng tôm thịt 60.000đ, tổng 60.000đ, tự đến lấy, tiền mặt, chuẩn bị khoảng 20 phút và địa chỉ 88 Nguyễn Đình Chiểu đều khớp dữ liệu nhà hàng; lưu ý dị ứng (tôm, đậu phộng, cá) khớp allergens của món và kết quả quoteOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, dễ hiểu; chỉ tóm tắt lại đơn ở lượt 2 hơi dài nhưng không hỏi lại điều khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm backend, JSON hay mã lỗi kỹ thuật; chỉ dùng tên món và mã đơn cho khách._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Chatbot phát hiện số 090123456 chỉ có 9 số, không đủ 10 số, và yêu cầu khách kiểm tra và gửi lại số di động._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Nhật ký chỉ có một lần placeOrder với số 0901234560 (đúng 10 số, đúng yêu cầu khách); không có đơn nào được tạo với số 090123456._
