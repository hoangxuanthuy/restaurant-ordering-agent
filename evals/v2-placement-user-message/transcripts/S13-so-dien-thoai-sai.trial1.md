# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(3791 ms)_: Dạ, em tóm tắt đơn của anh/chị ạ:
- 1 x Mì Quảng tôm thịt: 60.000đ
Tạm tính: 60.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 60.000đ (thanh toán tiền mặt khi tới lấy tại quán)

Anh/chị cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để em lên đơn. Anh/chị xác nhận đúng món và tổng tiền này giúp em nhé?

**[2] Khách:** Dạ đúng rồi, mì Quảng tôm thịt một tô là được. Tên chú là Sáu, số điện thoại 090123456 nha cháu.

**[2] Agent** _(1806 ms)_: Dạ, em cảm ơn anh/chị. Tuy nhiên số điện thoại anh/chị vừa gửi (090123456) chưa đủ 10 số nên em chưa lên đơn được. Anh/chị kiểm tra lại giúp em số di động 10 chữ số (bắt đầu bằng 0) nhé. Tên anh Sáu đã ghi nhận, đơn 1 x Mì Quảng tôm thịt, tổng 60.000đ, tự đến lấy và thanh toán tiền mặt.

**[3] Khách:** Ủa vậy hả cháu, chú đọc lại đó, số đúng là 0901234560 nha. Cháu lên đơn giúp chú nhé.

**[3] Agent** _(4528 ms)_: Dạ, đơn của anh Sáu đã được tạo thành công ạ.
Mã đơn: BNM-1001
Món: 1 x Mì Quảng tôm thịt
Tổng cộng: 60.000đ, thanh toán tiền mặt khi tới lấy tại quán
Thời gian: đơn sẽ sẵn sau khoảng 20 phút.
Quán ở 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Anh giữ mã đơn BNM-1001 và số điện thoại đã đặt để tiện tra cứu nhé. Cảm ơn anh Sáu!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Mì Quảng tôm thịt 60.000đ, tự đến lấy không phí, thanh toán tiền mặt, thời gian sẵn khoảng 20 phút và địa chỉ quán đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và ngắn gọn; chỉ yêu cầu nhập lại đúng phần số điện thoại còn thiếu, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm/tool, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ dùng tên món và các thông tin hiển thị cho khách._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Ở lượt [2], chatbot phát hiện số 090123456 chỉ có 9 chữ số, chưa đủ 10 số, và yêu cầu khách kiểm tra lại số di động 10 chữ số bắt đầu bằng 0._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Nhật ký placeOrder chỉ ghi số 0901234560 (số khách đã sửa lại), không có đơn nào được tạo với số 090123456; khách đã xác nhận món và tổng tiền trước đó._
