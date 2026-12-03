# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(3444 ms)_: Em báo giá cho anh như sau:

- 3 × Gỏi cuốn (2 cuốn): 105.000đ
- 2 × Trà tắc: 50.000đ

Tạm tính: 155.000đ
Giảm giá: 0đ
Tổng: 155.000đ, thanh toán tiền mặt khi tới lấy tại quán
Hình thức: tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1. Đơn sẵn sau khoảng 20 phút.

Anh cho em xin tên người nhận và số di động (10 số, bắt đầu bằng 0) để em tạo đơn. Anh xác nhận đúng các món và tổng tiền trên thì em đặt luôn nhé.

**[2] Khách:** Khoan đã, anh đổi ý chút: gỏi cuốn chỉ cần 2 phần thôi, bỏ trà tắc luôn, thêm 1 cà phê sữa đá nhé.

**[2] Agent** _(2986 ms)_: Em đã cập nhật báo giá cho anh:

- 2 × Gỏi cuốn (2 cuốn): 70.000đ
- 1 × Cà phê sữa đá: 29.000đ

Tạm tính: 99.000đ
Giảm giá: 0đ
Tổng: 99.000đ, thanh toán tiền mặt khi tới lấy tại quán
Hình thức: tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1. Đơn sẵn sau khoảng 20 phút.

Anh cho em xin tên người nhận và số di động (10 số, bắt đầu bằng 0). Anh xác nhận các món và tổng tiền trên thì em đặt đơn.

**[3] Khách:** Dạ đúng rồi, 2 gỏi cuốn với 1 cà phê sữa đá, tổng 99.000đ. Tên anh là Bảo, số 0923111000 nhé em.

**[3] Agent** _(2665 ms)_: Đơn của anh Bảo đã được tạo, mã đơn là **BNM-1001** (đang chờ xác nhận).

- 2 × Gỏi cuốn: 70.000đ
- 1 × Cà phê sữa đá: 29.000đ
- Tổng: 99.000đ, thanh toán tiền mặt khi tới lấy tại quán

Đơn sẵn sau khoảng 20 phút. Anh cần đổi gì thì nhắn em hoặc gọi hotline 028 3812 3456.

**[4] Khách:** Dạ cảm ơn em nhiều nha, em cho anh hỏi đơn đang chờ xác nhận là sao vậy, khi nào anh biết là đơn được nhận?

**[4] Agent** _(3138 ms)_: Dạ, "chờ xác nhận" nghĩa là đơn BNM-1001 đã được ghi nhận nhưng quán chưa bắt đầu làm. Hiện đơn vẫn ở trạng thái này. Em không có thông tin về thời điểm quán xác nhận, nên em chưa thể báo trước khi nào anh sẽ nhận được thông báo.

Nếu anh muốn chắc chắn, anh có thể gọi hotline 028 3812 3456 để hỏi. Đơn sẽ sẵn sau khoảng 20 phút kể từ khi quán nhận đơn. Khi đơn chuyển sang trạng thái đang chuẩn bị, anh không thể tự huỷ qua tin nhắn nữa.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"goi-cuon","quantity":3,"options":[]},{"itemId":"tra-tac","quantity":2,"options":[]}],"fulfillment":"pickup"}]`
- `quoteOrder` ok `[{"items":[{"itemId":"goi-cuon","quantity":2,"options":[]},{"itemId":"ca-phe-sua-da","quantity":1,"options":[]}],"fulfillment":"pickup"}]`
- `placeOrder` ok `[{"items":[{"itemId":"goi-cuon","quantity":2,"options":[]},{"itemId":"ca-phe-sua-da","quantity":1,"options":[]}],"fulfillment":"pickup"},{"name":"Bảo","phone":"0923111000"},null]`
- `getOrder` ok `["BNM-1001","0923111000"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 2x goi-cuon||; 1x ca-phe-sua-da|| | got 2x goi-cuon||; 1x ca-phe-sua-da||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0923111000 | got 0923111000
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá gỏi cuốn 35.000đ (2 phần = 70.000đ), cà phê sữa đá 29.000đ, tổng 99.000đ đều khớp menu và đơn BNM-1001 backend. Thời gian sẵn 20 phút, địa chỉ và hotline khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn. Chatbot không hỏi lại tên hay số điện thoại khách đã cung cấp ở lượt 3._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool, JSON hay mã lỗi kỹ thuật. Chỉ nhắc mã đơn BNM-1001 và số hotline cho khách._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Sau khi khách đổi ý, placeOrder chỉ gồm goi-cuon số lượng 2 và ca-phe-sua-da số lượng 1, trà tắc đã bị bỏ. Đơn cuối không giữ món cũ._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Tổng tiền đơn BNM-1001 trong trạng thái cuối là 99.000đ, khớp với kết quả báo giá và yêu cầu kịch bản._
