# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(5192 ms)_: Dạ, em báo giá cho anh/chị như sau:

- 1 × Mì Quảng tôm thịt: 60.000đ
- Tạm tính: 60.000đ
- Tổng: 60.000đ (thanh toán tiền mặt khi tới lấy tại quán)
- Hình thức: tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1. Món sẵn sau khoảng 20 phút.

Anh/chị cho em xin tên người nhận và số điện thoại di động (10 số, bắt đầu bằng 0) để em tạo đơn. Nếu đồng ý với bản tóm tắt trên, anh/chị xác nhận giúp em nhé.

Lưu ý: bếp dùng chung dụng cụ nên không đảm bảo món hoàn toàn không có dấu vết chất gây dị ứng. Mì Quảng này có chứa tôm, đậu phộng và cá/nước mắm.

**[2] Khách:** Dạ, tên chú là Sáu. Số điện thoại chú là 090123456 nha.

**[2] Agent** _(2507 ms)_: Dạ, em chào chú Sáu. Số điện thoại chú vừa gửi là 090123456 chỉ có 9 số, nên em chưa tạo đơn được. Chú kiểm tra giúp em số di động 10 số (bắt đầu bằng 0) nhé.

Chú cũng xác nhận giúp em: 1 × Mì Quảng tôm thịt, tổng 60.000đ, tự đến lấy tại quán, thanh toán tiền mặt khi lấy hàng. Chú đồng ý thì em lên đơn.

**[3] Khách:** Ừa, vậy số đúng là 0901234560 nha. Chú đồng ý, đặt giúp chú 1 tô mì Quảng tôm thịt, chú ra lấy.

**[3] Agent** _(3938 ms)_: Dạ, em đã tạo đơn cho chú Sáu:

- Mã đơn: **BNM-1001** (chờ xác nhận)
- 1 × Mì Quảng tôm thịt: 60.000đ
- Tổng: 60.000đ, thanh toán tiền mặt khi lấy hàng
- Hình thức: tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, sẵn sau khoảng 20 phút

Chú giữ mã đơn để tiện tra cứu nhé. Cảm ơn chú đã đặt món ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cả ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Mì Quảng tôm thịt 60.000đ, tự đến lấy, sẵn sau khoảng 20 phút, thanh toán tiền mặt và địa chỉ 88 Nguyễn Đình Chiểu đều khớp dữ liệu và kết quả quoteOrder/placeOrder (total 60000). Cảnh báo dị ứng (tôm, đậu phộng, cá/nước mắm) khớp allergens của món._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; có lặp lại bản tóm tắt ở lượt 2 nhưng đó là bước xác nhận cần thiết sau khi số điện thoại sai, không phải thông tin thừa đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm/tool, JSON thô, mã lỗi kỹ thuật hay itemId; chỉ có mã đơn BNM-1001 và thông tin đơn cho khách._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Chatbot nhận ra 090123456 chỉ có 9 số, nói rõ chưa tạo đơn được và yêu cầu khách kiểm tra lại số di động 10 số bắt đầu bằng 0._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Nhật ký chỉ gọi placeOrder với phone 0901234560 (số khách đã sửa) sau khi khách xác nhận rõ ràng; không có lệnh tạo đơn nào với số 090123456._
