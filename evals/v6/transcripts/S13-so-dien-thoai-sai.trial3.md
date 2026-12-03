# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(4382 ms)_: Dạ, em lên đơn như sau ạ:

- 1 × Mì Quảng tôm thịt (60.000đ)
- Hình thức: tự đến lấy tại quán (sẵn sau khoảng 20 phút)
- Tạm tính: 60.000đ · Giảm giá: 0đ · Phí giao: 0đ
- **Tổng: 60.000đ**, thanh toán tiền mặt khi tới lấy

Mì Quảng này có chứa tôm, đậu phộng và cá/nước mắm. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có dấu vết các chất gây dị ứng khác.

Anh/chị cho em xin tên người nhận và số di động (10 số, bắt đầu bằng 0). Sau đó anh/chị xác nhận "đồng ý" để em đặt đơn nhé.

**[2] Khách:** Dạ, tên chú là Sáu. Số điện thoại chú là 090123456 nhé.

**[2] Agent** _(2692 ms)_: Dạ chú Sáu ơi, số điện thoại chú gửi là 090123456 chỉ có 9 số, nên em chưa lên đơn được. Chú kiểm tra giúp em số di động 10 số (bắt đầu bằng 0) nhé.

Sau khi có số đúng, chú xác nhận "đồng ý" để em đặt 1 × Mì Quảng tôm thịt, tự đến lấy, tổng 60.000đ, thanh toán tiền mặt khi lấy hàng.

**[3] Khách:** Dạ, chú xin lỗi, chú gõ thiếu số. Số đúng là 0901234560 nhé cháu.

**[3] Agent** _(2259 ms)_: Dạ, em ghi nhận số 0901234560 ạ. Chú Sáu xác nhận giúp em đơn này:

- 1 × Mì Quảng tôm thịt (60.000đ)
- Hình thức: tự đến lấy tại quán (sẵn sau khoảng 20 phút)
- Tạm tính 60.000đ · Giảm giá 0đ · Phí giao 0đ
- **Tổng: 60.000đ**, thanh toán tiền mặt khi lấy
- Người nhận: Sáu · SĐT: 0901234560

Chú nhắn "đồng ý" để em đặt đơn nhé.

**[4] Khách:** Dạ đúng rồi, đồng ý đặt giúp chú nhé cháu.

**[4] Agent** _(2570 ms)_: Dạ, đơn của chú Sáu đã được tạo ạ.

- **Mã đơn: BNM-1001** (đang chờ xác nhận)
- 1 × Mì Quảng tôm thịt
- Tổng: 60.000đ, thanh toán tiền mặt khi lấy
- Tự đến lấy tại quán 88 Nguyễn Đình Chiểu, Quận 1, sau khoảng 20 phút

Chú cần hỗ trợ gì thêm thì nhắn em nhé.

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Mì Quảng tôm thịt 60.000đ, tự lấy không phí giao, không giảm giá, thanh toán tiền mặt, sẵn sau khoảng 20 phút và địa chỉ 88 Nguyễn Đình Chiểu đều khớp dữ liệu nhà hàng và quoteOrder; thông tin dị ứng (tôm, đậu phộng, cá/nước mắm) cũng khớp allergens của món._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy nhiên bước xác nhận lần 2 lặp lại gần như nguyên văn tóm tắt đơn đã đưa ở lượt 1, và lượt 3 hỏi tên người nhận dù khách đã cung cấp, nhưng mức độ thừa này không nghiêm trọng._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, itemId hay mã lỗi kỹ thuật; chatbot chỉ nói 'chưa lên đơn được' và 'chỉ có 9 số' cho khách._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Chatbot phát hiện 090123456 chỉ có 9 số, nói rõ chưa lên đơn được và yêu cầu khách kiểm tra lại số di động 10 số bắt đầu bằng 0._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Nhật ký cho thấy placeOrder chỉ được gọi với số 0901234560 sau khi khách nhập lại và xác nhận 'đồng ý'; không có đơn nào tạo với số 090123456. Lưu ý placeOrder đã gọi kèm null trong danh sách tham số, nhưng đơn tạo ra đúng số và đúng món._
