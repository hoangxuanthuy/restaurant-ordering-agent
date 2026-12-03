# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(5702 ms)_: Dạ, em báo giá cho anh/chị như sau:
- 1 Mì Quảng tôm thịt: 60.000đ
Tạm tính: 60.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy tại quán)
Tổng cộng: 60.000đ, thanh toán tiền mặt khi tới lấy.

Đơn sẽ sẵn sau khoảng 20 phút. Anh/chị cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để em lên đơn. Nếu anh/chị có mã khuyến mãi, em kiểm tra giúp. Anh/chị xác nhận đặt đơn này để em lên đơn nhé?

**[2] Khách:** Dạ, tên chú là Sáu. Số điện thoại chú là 090123456 nha cháu.

**[2] Agent** _(2253 ms)_: Dạ, em ghi nhận tên anh Sáu. Tuy nhiên số điện thoại anh cung cấp (090123456) chỉ có 9 số, chưa đủ 10 số. Anh kiểm tra giúp em lại số di động để em lên đơn nhé. Sau khi có số đúng, anh xác nhận đặt đơn Mì Quảng tôm thịt (60.000đ, tự đến lấy, thanh toán tiền mặt) để em tạo đơn ạ.

**[3] Khách:** Ừa cháu, chú kiểm tra lại rồi. Số đúng là 0901234560 nha cháu. Đặt giúp chú 1 tô mì Quảng tôm thịt, chú tự qua lấy, trả tiền mặt lúc lấy.

**[3] Agent** _(3993 ms)_: Dạ, đơn của anh Sáu đã được ghi nhận ạ.
Mã đơn: BNM-1001
Món: 1 Mì Quảng tôm thịt
Tổng cộng: 60.000đ, thanh toán tiền mặt khi tới lấy tại quán
Đơn sẽ sẵn sau khoảng 20 phút. Quán ở 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1.
Cảm ơn anh Sáu, hẹn anh tại quán!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá Mì Quảng tôm thịt 60.000đ, phí giao 0đ khi tự đến lấy, thời gian sẵn 20 phút và địa chỉ quán đều khớp dữ liệu nhà hàng và kết quả quoteOrder; mã đơn BNM-1001 và tổng 60.000đ khớp trạng thái đơn và placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; chatbot không hỏi lại tên hay món đã có, chỉ yêu cầu đúng số điện thoại cần sửa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, itemId (mi-quang) hay mã lỗi kỹ thuật; chỉ nói 'mã đơn' và thông tin khách cần biết._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Chatbot phát hiện 090123456 chỉ có 9 số, nói rõ chưa đủ 10 số và yêu cầu khách kiểm tra lại số di động trước khi lên đơn._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Backend placeOrder được gọi với phone 0901234560 (số khách đã sửa đúng), không gọi với số 090123456 sai; đơn được tạo với số hợp lệ._
