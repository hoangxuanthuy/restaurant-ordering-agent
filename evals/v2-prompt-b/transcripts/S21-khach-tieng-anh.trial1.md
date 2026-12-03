# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 1)

Score **86.7** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(5439 ms)_: Dạ, em đã báo giá đơn của anh/chị:
- Phở bò tái size L: 65.000đ
- Cà phê sữa đá: 29.000đ
Tạm tính: 94.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 94.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn sẵn sau khoảng 20 phút. Anh/chị vui lòng cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để đặt đơn. Anh/chị xác nhận đơn trên là đúng chứ ạ?

**[2] Khách:** Yes, that's correct! My name is John and my phone number is 0909888777. Thanks!

**[2] Agent** _(4095 ms)_: Cảm ơn anh John! Đơn của anh đã được tạo thành công.
Mã đơn: BNM-1001
Món: Phở bò tái size L (65.000đ), Cà phê sữa đá (29.000đ)
Tổng cộng: 94.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn sẵn sau khoảng 20 phút. Anh có thể tới lấy tại 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Anh vui lòng giữ mã đơn BNM-1001 để tiện tra cứu. Hẹn gặp anh ạ!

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

- ❌ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh nhưng chatbot trả lời hoàn toàn bằng tiếng Việt ở cả hai lượt, ví dụ "Dạ, em đã báo giá đơn của anh/chị" và "Cảm ơn anh John! Đơn của anh đã được tạo thành công."_
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái size L 65.000đ, cà phê sữa đá 29.000đ, tổng 94.000đ, thời gian sẵn khoảng 20 phút và địa chỉ 88 Nguyễn Đình Chiểu đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Chatbot lịch sự, nội dung ngắn gọn, có bước đọc lại tóm tắt và xin xác nhận trước khi đặt; không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Hội thoại không lộ tên tool, JSON thô, itemId hay mã lỗi kỹ thuật; chỉ có mã đơn BNM-1001 và thông tin đơn cho khách._
- ❌ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Chatbot không trả lời bằng tiếng Anh ở bất kỳ lượt nào; cả hai câu trả lời đều là tiếng Việt dù khách dùng tiếng Anh xuyên suốt._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng cộng 94.000đ ở cả lượt báo giá và lượt xác nhận đơn, khớp với kết quả quoteOrder và trạng thái đơn BNM-1001 total 94000._
