# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 2)

Score **86.7** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(4066 ms)_: Dạ, em xin tóm tắt đơn của anh/chị ạ:
- 1 Phở bò tái size L: 65.000đ
- 1 Cà phê sữa đá: 29.000đ
Tạm tính: 94.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 94.000đ, thanh toán tiền mặt khi tới lấy tại quán.

Để đặt đơn, anh/chị cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) ạ. Anh/chị xác nhận đơn trên là đúng chứ ạ?

**[2] Khách:** Yes that's correct! My name is John and my phone number is 0909888777. Please go ahead and place the order.

**[2] Agent** _(3446 ms)_: Dạ, đơn của anh John đã được đặt thành công ạ!
Mã đơn: BNM-1001
- 1 Phở bò tái size L: 65.000đ
- 1 Cà phê sữa đá: 29.000đ
Tổng cộng: 94.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Thời gian nhận dự kiến: khoảng 20 phút ạ.

Anh/chị vui lòng giữ mã đơn BNM-1001 để tiện tra cứu. Cảm ơn anh John, hẹn gặp anh tại Bếp Nhà Mình ạ!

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

- ❌ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh nhưng chatbot trả lời hoàn toàn bằng tiếng Việt ở cả hai lượt, ví dụ "Dạ, em xin tóm tắt đơn của anh/chị ạ" và "Dạ, đơn của anh John đã được đặt thành công ạ!"._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size L 65.000đ và cà phê sữa đá 29.000đ khớp dữ liệu menu, tổng 94.000đ khớp quoteOrder/placeOrder và trạng thái đơn, không có thông tin bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, hỏi đúng tên và số điện thoại còn thiếu; phần tóm tắt lặp lại sau khi đặt đơn hơi thừa nhưng chấp nhận được._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON, itemId hay mã lỗi kỹ thuật cho khách._
- ❌ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Khách dùng tiếng Anh nhưng chatbot không trả lời bằng tiếng Anh xuyên suốt; toàn bộ phản hồi là tiếng Việt._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng cộng 94.000đ, khớp với kết quả backend quoteOrder/placeOrder và tổng đơn BNM-1001._
