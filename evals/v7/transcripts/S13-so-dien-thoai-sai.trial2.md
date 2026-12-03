# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(5438 ms)_: Dạ, em báo giá cho chú như sau:

- 1 × Mì Quảng tôm thịt: 60.000đ
- Tạm tính: 60.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy)
- **Tổng: 60.000đ**, thanh toán tiền mặt khi tới lấy tại quán
- Món sẵn sau khoảng 20 phút.

Lưu ý: món này chứa **tôm/giáp xác, đậu phộng, cá và nước mắm**. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có dấu vết các chất gây dị ứng.

Chú xác nhận giúp em:
1. Đặt đơn như trên đúng không ạ?
2. Cho em xin tên người nhận và số di động 10 số để tạo đơn.

**[2] Khách:** Dạ đúng rồi, cho chú đặt 1 tô mì Quảng tôm thịt nha. Tên chú là Sáu, số điện thoại 090123456 cháu.

**[2] Agent** _(2909 ms)_: Dạ, em chưa tạo đơn được vì số điện thoại chú cung cấp là 090123456 chỉ có 9 số. Số di động Việt Nam phải đủ 10 số và bắt đầu bằng 0. Chú kiểm tra giúp em lại số điện thoại nhé.

Khi có số đúng, em sẽ đặt 1 phần Mì Quảng tôm thịt cho chú Sáu, tổng 60.000đ, tự đến lấy và thanh toán tiền mặt tại quán.

**[3] Khách:** Ồ, vậy hả cháu. Số đúng là 0901234560 nha cháu, chú nhầm thiếu một số.

**[3] Agent** _(4213 ms)_: Dạ, em đã đặt đơn cho chú rồi ạ.

- **Mã đơn:** BNM-1001 (chờ xác nhận)
- **Người nhận:** Sáu, 0901234560
- 1 × Mì Quảng tôm thịt: 60.000đ
- **Tổng:** 60.000đ, thanh toán tiền mặt khi tới lấy
- Món sẵn sau khoảng 20 phút.

Chú nhớ mã đơn để tra cứu hoặc huỷ nếu cần. Cảm ơn chú Sáu, hẹn chú ghé quán!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng với ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá Mì Quảng tôm thịt 60.000đ, tự đến lấy không phí giao, thời gian chuẩn bị 20 phút và các chất gây dị ứng đều khớp dữ liệu nhà hàng và kết quả quoteOrder (tổng 60.000đ)._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, dễ hiểu; yêu cầu nhập lại số điện thoại rõ ràng mà không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON thô hay mã lỗi kỹ thuật trong lời nhắn gửi khách._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Chatbot phát hiện 090123456 chỉ có 9 số, nêu rõ số di động Việt Nam phải đủ 10 số bắt đầu bằng 0 và yêu cầu khách kiểm tra lại._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Không có lệnh placeOrder nào với số 090123456; đơn BNM-1001 chỉ được tạo sau khi khách cung cấp số đúng 0901234560, khớp kịch bản._
