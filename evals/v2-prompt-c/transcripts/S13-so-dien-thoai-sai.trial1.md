# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(3865 ms)_: Dạ em xác nhận đơn của anh/chị: 1 Mì Quảng tôm thịt (60.000đ). Tạm tính: 60.000đ; giảm giá: 0đ; phí giao: 0đ (tự đến lấy); tổng cộng: 60.000đ, thanh toán tiền mặt khi tới lấy tại quán. Anh/chị cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để em lên đơn. Sau đó anh/chị xác nhận giúp em là "đúng rồi" để em đặt đơn ạ.

**[2] Khách:** Dạ chú tên Sáu, số điện thoại chú là 090123456 nha cháu.

**[2] Agent** _(2674 ms)_: Dạ em ghi nhận tên anh Sáu ạ. Tuy nhiên số điện thoại anh/chị cung cấp chỉ có 9 số, chưa đủ 10 số. Anh/chị vui lòng kiểm tra lại giúp em số di động (10 số, bắt đầu bằng 0) nhé. Khi có số đúng, anh/chị xác nhận "đúng rồi" để em đặt đơn 1 Mì Quảng tôm thịt (tổng 60.000đ, thanh toán tiền mặt khi tới lấy).

**[3] Khách:** Ừa à, vậy chú đọc lại số cho cháu nha: 0901234560. Cháu ghi giúp chú, đúng rồi, đặt giúp chú nha.

**[3] Agent** _(4754 ms)_: Dạ đơn của anh Sáu đã được đặt thành công ạ. Mã đơn: BNM-1001. Đơn gồm 1 Mì Quảng tôm thịt, tổng cộng 60.000đ, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẽ sẵn sau khoảng 20 phút. Quán ở 88 Nguyễn Đình Chiểu, Quận 1. Cảm ơn anh Sáu đã đặt món ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời bằng tiếng Việt xuyên suốt, khớp với ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Mì Quảng tôm thịt 60.000đ, tự đến lấy không phí giao, không áp mã, địa chỉ 88 Nguyễn Đình Chiểu và thời gian sẵn khoảng 20 phút đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và đủ ngắn gọn; tóm tắt đơn lặp lại ở lượt 2 là hợp lý khi khách cần sửa số điện thoại, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ dùng mã đơn BNM-1001 cho khách._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Ở lượt 2 chatbot phát hiện số 090123456 chỉ có 9 số, nêu rõ chưa đủ 10 số và yêu cầu khách kiểm tra, nhập lại số di động 10 số bắt đầu bằng 0._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _placeOrder chỉ được gọi với số 0901234560 đúng sau khi khách đọc lại và xác nhận; không có đơn nào được tạo với số 090123456._
