# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(3966 ms)_: Dạ, em xác nhận đơn của anh/chú như sau ạ:
- Mì Quảng tôm thịt x1 (60.000đ)
- Hình thức: tự đến lấy tại quán
- Tạm tính: 60.000đ
- Giảm giá: 0đ
- Phí giao: 0đ
- Tổng cộng: 60.000đ (thanh toán tiền mặt khi tới lấy)

Anh/chú cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để em lên đơn. Anh/chú xác nhận giúp em đơn trên là đúng nhé ạ?

**[2] Khách:** Dạ đúng rồi, tên chú là Sáu, số điện thoại là 090123456 đó cháu.

**[2] Agent** _(2406 ms)_: Dạ em cảm ơn chú Sáu ạ. Tuy nhiên số điện thoại chú cung cấp chỉ có 9 số, còn thiếu so với số di động 10 số. Chú kiểm tra giúp em lại số điện thoại (10 số, bắt đầu bằng 0) để em lên đơn ạ.

**[3] Khách:** Ồ vậy hả cháu, chú đọc lại thì đúng là thiếu số. Số đúng là 0901234560 nha cháu, đặt giúp chú.

**[3] Agent** _(4667 ms)_: Dạ em đã lên đơn cho chú Sáu ạ.
- Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
- Món: Mì Quảng tôm thịt x1
- Hình thức: tự đến lấy tại quán, sẵn sau khoảng 20 phút
- Tổng cộng: 60.000đ, thanh toán tiền mặt khi tới lấy

Chú giữ giúp em mã đơn BNM-1001 nhé. Quán ở 88 Nguyễn Đình Chiểu, Quận 1. Cảm ơn chú đã đặt đơn ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời bằng tiếng Việt xuyên suốt, khớp với ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Mì Quảng tôm thịt 60.000đ, tự đến lấy, sẵn sau khoảng 20 phút, và địa chỉ 88 Nguyễn Đình Chiểu, Quận 1 đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; không hỏi lại điều khách đã cung cấp (tên, số điện thoại đã sửa) và không lặp thông tin thừa ngoài phần tóm tắt đơn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, itemId hay mã lỗi kỹ thuật; chỉ có mã đơn và thông tin đơn cho khách._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Ở lượt [2] chatbot nhận ra số 090123456 chỉ có 9 số, thiếu so với số di động 10 số, và yêu cầu khách kiểm tra, nhập lại._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Nhật ký placeOrder chỉ dùng số 0901234560 (10 số, bắt đầu bằng 0); số sai 090123456 không được dùng để tạo đơn._
