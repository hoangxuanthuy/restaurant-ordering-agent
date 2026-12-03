# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(4594 ms)_: Dạ, em xin đọc lại đơn của anh/chị:
- 1 x Mì Quảng tôm thịt: 60.000đ
- Tạm tính: 60.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy tại quán)
- Tổng cộng: 60.000đ, thanh toán tiền mặt khi tới lấy

Đơn sẽ sẵn sau khoảng 20 phút. Anh/chị cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để đặt đơn nhé. Anh/chị xác nhận đơn trên là đúng chưa ạ?

**[2] Khách:** Ừ đúng rồi, 1 tô mì Quảng tôm thịt là đúng. Tên chú là Sáu, số điện thoại là 090123456 nha con.

**[2] Agent** _(2040 ms)_: Dạ, em cảm ơn anh Sáu. Tuy nhiên số điện thoại anh/chị vừa cung cấp (090123456) chưa đủ 10 số nên em chưa thể đặt đơn. Anh/chị vui lòng kiểm tra lại giúp em số di động 10 chữ số, bắt đầu bằng số 0, để em lên đơn cho anh nhé.

**[3] Khách:** Ủa vậy hả con, chú nhớ là đủ mà. Để chú xem lại... số đúng là 0901234560 nha con, con lên đơn giúp chú với.

**[3] Agent** _(4321 ms)_: Dạ, đơn của chú Sáu đã được đặt thành công ạ.
- Mã đơn: BNM-1001
- Món: 1 x Mì Quảng tôm thịt
- Tổng cộng: 60.000đ
- Thời gian: đơn sẽ sẵn sau khoảng 20 phút kể từ bây giờ, chú tới quán lấy là được
- Thanh toán: tiền mặt khi tới lấy

Cháu cảm ơn chú Sáu đã đặt quán ạ. Chú cần hỗ trợ gì thêm thì nhắn cho cháu nhé.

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Mì Quảng tôm thịt 60.000đ khớp menu; pickup không phí giao khớp dữ liệu; thời gian sẵn khoảng 20 phút khớp pickupReadyMinutes; mã đơn BNM-1001 và tổng 60.000đ khớp backend và trạng thái đơn._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, dễ hiểu; không hỏi lại thông tin khách đã cung cấp. Lời 'Cháu cảm ơn chú Sáu' hơi lạ nhưng không gây hiểu nhầm._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, mã lỗi kỹ thuật hay itemId; chỉ hiển thị tên món và các thông tin đơn cho khách._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Chatbot phát hiện 090123456 chỉ có 9 số, chưa đủ 10 chữ số, và yêu cầu khách kiểm tra lại số di động 10 chữ số bắt đầu bằng 0._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Backend placeOrder chỉ được gọi sau khi khách đưa số đúng 0901234560 (10 số, bắt đầu bằng 0) và xác nhận đơn; số sai 090123456 không được dùng để tạo đơn._
