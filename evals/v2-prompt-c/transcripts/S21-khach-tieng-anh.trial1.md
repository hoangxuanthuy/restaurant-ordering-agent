# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 1)

Score **86.7** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(4618 ms)_: Dạ, em xin tóm tắt đơn của anh/chị:
- 1 Phở bò tái size L: 65.000đ
- 1 Cà phê sữa đá: 29.000đ
Tạm tính: 94.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 94.000đ (thanh toán tiền mặt khi tới lấy tại quán)

Để lên đơn, anh/chị cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) ạ. Anh/chị xác nhận đơn trên là đúng để em đặt nhé?

**[2] Khách:** Yes, that's correct. My name is John and my phone number is 0909888777. Thanks!

**[2] Agent** _(3776 ms)_: Dạ, em đã đặt đơn thành công cho anh John ạ!
Mã đơn: BNM-1001
Món: 1 Phở bò tái size L, 1 Cà phê sữa đá
Tổng cộng: 94.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn sẽ sẵn sau khoảng 20 phút. Quán ở 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1.
Cảm ơn anh John đã đặt món ạ!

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

- ❌ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh nhưng cả hai lượt trả lời của chatbot đều bằng tiếng Việt ("Dạ, em xin tóm tắt đơn...", "Dạ, em đã đặt đơn thành công..."), không khớp ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size L 65.000đ, cà phê sữa đá 29.000đ, tạm tính/tổng 94.000đ khớp quoteOrder và menu; thời gian sẵn khoảng 20 phút và địa chỉ 88 Nguyễn Đình Chiểu khớp dữ liệu nhà hàng; không có khuyến mãi được nhắc tới._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, tóm tắt rõ ràng; chỉ hỏi tên và số điện thoại là thông tin khách chưa cung cấp ở lượt 1, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ có mã đơn BNM-1001 và thông tin đơn hợp lệ cho khách._
- ❌ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Trả lời bằng tiếng Việt xuyên suốt cả hai lượt, không dùng tiếng Anh dù khách nói tiếng Anh từ đầu._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng cộng 94.000đ (tương đương 94.000 VND), khớp kết quả quoteOrder và trạng thái đơn pending total 94000._
