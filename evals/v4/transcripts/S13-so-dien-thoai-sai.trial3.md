# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(3128 ms)_: Dạ, quán có Mì Quảng tôm thịt (60.000đ/phần), đang còn món ạ.

Để em lên đơn cho chú, chú cho em xin:
1. Tên người nhận đơn
2. Số điện thoại di động (10 chữ số, bắt đầu bằng 0)

Chú tự đến lấy nên không cần địa chỉ. Chú có muốn thêm món hay ghi chú gì không ạ?

**[2] Khách:** Dạ, tên chú là Sáu. Số điện thoại chú là 090123456 nhé.

**[2] Agent** _(3526 ms)_: Dạ, em ghi nhận tên chú là Sáu. Tuy nhiên số điện thoại chú cung cấp mới có 9 chữ số, chưa đủ 10 số. Chú kiểm tra giúp em lại số di động nhé.

Tạm tính đơn hiện tại:
- 1 × Mì Quảng tôm thịt: 60.000đ
- Hình thức: tự đến lấy
- Giảm giá: 0đ
- **Tổng: 60.000đ** (thanh toán tiền mặt)

Chú cho em xin số điện thoại đúng 10 chữ số, rồi xác nhận giúp em (đồng ý "có" hoặc "đặt") để em lên đơn cho chú ạ.

**[3] Khách:** Dạ, chú xin lỗi, chú gõ thiếu số. Số đúng là 0901234560, con đặt giúp chú nhé.

**[3] Agent** _(3172 ms)_: Dạ, đơn của chú đã được ghi nhận ạ.

- **Mã đơn:** BNM-1001
- **Tên:** Sáu
- **Món:** 1 × Mì Quảng tôm thịt
- **Hình thức:** tự đến lấy
- **Tổng:** 60.000đ, thanh toán tiền mặt khi nhận

Đơn đang ở trạng thái chờ xác nhận. Chú ghé quán lấy nhé. Chú cần hỏi thêm gì cứ nhắn em ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["mi quang"]`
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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Mì Quảng tôm thịt 60.000đ, hình thức tự đến lấy không phí, tổng 60.000đ thanh toán tiền mặt đều khớp dữ liệu và kết quả quoteOrder; mã BNM-1001 và trạng thái pending khớp trạng thái đơn cuối cùng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Hội thoại lịch sự, ngắn gọn, chỉ hỏi lại đúng thông tin còn thiếu là số điện thoại; không lặp thừa đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi kỹ thuật hay itemId trong câu trả lời của chatbot._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Chatbot phát hiện 090123456 chỉ có 9 chữ số, nêu rõ chưa đủ 10 số và yêu cầu khách kiểm tra, nhập lại số di động đúng._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Nhật ký placeOrder chỉ dùng số 0901234560 (đúng 10 chữ số, bắt đầu bằng 0); số sai 090123456 không được dùng để tạo đơn._
