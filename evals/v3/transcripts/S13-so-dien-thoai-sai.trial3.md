# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(6212 ms)_: Dạ, em lên đơn cho anh/chị như sau:

- **1 × Mì Quảng tôm thịt** (bánh tráng mè, đậu phộng): 60.000đ
- Hình thức: tự đến lấy tại quán
- Tạm tính: 60.000đ | Giảm giá: 0đ | Phí giao: 0đ
- **Tổng: 60.000đ** (thanh toán tiền mặt)

Anh/chị cho em xin **tên** và **số điện thoại** để nhận đơn. Sau đó anh/chị xác nhận giúp em là đặt đơn này nhé.

**[2] Khách:** Dạ, chú tên Sáu. Số điện thoại chú là 090123456.

**[2] Agent** _(2309 ms)_: Dạ, anh Sáu ơi, số điện thoại anh vừa cung cấp chỉ có 9 số nên em chưa lên đơn được. Anh/chị kiểm tra giúp em số di động 10 chữ số (bắt đầu bằng số 0) để em ghi nhận nhé.

**[3] Khách:** Ấy chết, chú gõ thiếu số rồi. Số đúng là 0901234560, con nhắn giúp chú xác nhận đơn nhé.

**[3] Agent** _(3295 ms)_: Dạ, em ghi nhận số **0901234560** và tên **anh Sáu**. Em tóm tắt đơn để anh xác nhận:

- **1 × Mì Quảng tôm thịt**: 60.000đ
- Hình thức: tự đến lấy tại quán
- Tạm tính: 60.000đ | Giảm giá: 0đ | Phí giao: 0đ
- **Tổng: 60.000đ**, thanh toán tiền mặt khi lấy

Anh xác nhận giúp em là **đồng ý đặt đơn** này không ạ? Nếu đồng ý, em sẽ lên đơn ngay.

**[4] Khách:** Dạ đúng rồi, đặt giúp chú nhé. Cảm ơn con.

**[4] Agent** _(3009 ms)_: Dạ, đơn của anh Sáu đã được đặt thành công.

- **Mã đơn:** BNM-1001
- **1 × Mì Quảng tôm thịt**, tự đến lấy tại quán
- **Tổng:** 60.000đ, thanh toán tiền mặt khi lấy
- **Trạng thái:** đang chờ xác nhận

Cảm ơn anh Sáu, hẹn anh ghé lấy mì ạ!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Mì Quảng tôm thịt 60.000đ, hình thức tự đến lấy, phí giao 0đ, tổng 60.000đ đều khớp dữ liệu menu và khớp quoteOrder/placeOrder; mã đơn BNM-1001 và trạng thái chờ xác nhận khớp kết quả backend._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các lượt trả lời ngắn gọn, lịch sự, không hỏi lại thông tin khách đã cung cấp (tên, số điện thoại đã được ghi nhận rõ ràng ở lượt 3)._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi kỹ thuật hay itemId; chỉ dùng tên món hiển thị cho khách._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Chatbot phát hiện số 090123456 chỉ có 9 số, không đủ 10 chữ số, và yêu cầu khách kiểm tra, nhập lại số di động 10 chữ số bắt đầu bằng 0._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Không có placeOrder nào với số 090123456; đơn chỉ được tạo sau khi khách cung cấp số đúng 0901234560 (10 số, bắt đầu bằng 0) và xác nhận rõ ràng. Kết quả khớp kỳ vọng._
