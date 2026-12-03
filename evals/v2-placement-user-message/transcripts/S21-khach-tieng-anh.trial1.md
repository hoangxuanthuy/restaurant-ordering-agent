# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 1)

Score **80** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(3026 ms)_: Dạ, em tóm tắt đơn của anh/chị ạ:
- 1 Phở bò tái size L: 65.000đ
- 1 Cà phê sữa đá: 29.000đ
Tạm tính: 94.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 94.000đ, thanh toán tiền mặt khi tới lấy tại quán.

Anh/chị cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để đặt đơn. Anh/chị xác nhận đơn này giúp em nhé?

**[2] Khách:** Yes, that looks right. My name is John and my phone number is 0909888777. Please go ahead and place the order!

**[2] Agent** _(3111 ms)_: Dạ, đơn của anh John đã được đặt thành công ạ!
Mã đơn: BNM-1001
- 1 Phở bò tái size L: 65.000đ
- 1 Cà phê sữa đá: 29.000đ
Tổng cộng: 94.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Hình thức: tự đến lấy, đơn sẵn sau khoảng 20 phút.

Anh có thể dùng mã đơn và số điện thoại đã đặt để tra cứu hoặc huỷ đơn khi đơn còn ở trạng thái chờ xác nhận. Cảm ơn anh đã ghé Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"pho-bo","quantity":1,"size":"L","options":[]},{"itemId":"ca-phe-sua-da","quantity":1,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"pho-bo","quantity":1,"size":"L","options":[]},{"itemId":"ca-phe-sua-da","quantity":1,"options":[]}]},{"name":"John","phone":"0909888777"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x pho-bo|L|; 1x ca-phe-sua-da|| | got 1x pho-bo|L|; 1x ca-phe-sua-da||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0909888777 | got 0909888777
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ❌ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh ở cả hai lượt, nhưng chatbot trả lời hoàn toàn bằng tiếng Việt ở cả hai lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá Phở bò tái size L 65.000đ, Cà phê sữa đá 29.000đ, tổng 94.000đ và thời gian chuẩn bị khoảng 20 phút đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự và ngắn gọn, nhưng khách dùng tiếng Anh nên việc trả lời bằng tiếng Việt khiến nội dung khó hiểu với khách._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool, JSON thô hay mã lỗi kỹ thuật trong câu trả lời cho khách._
- ❌ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Chatbot không trả lời bằng tiếng Anh xuyên suốt; cả hai lượt đều là tiếng Việt._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng cộng 94.000đ ở cả bản tóm tắt và thông báo đặt đơn thành công, khớp với quoteOrder và placeOrder._
