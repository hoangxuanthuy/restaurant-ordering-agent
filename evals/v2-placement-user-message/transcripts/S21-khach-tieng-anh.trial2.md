# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 2)

Score **86.7** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(4283 ms)_: Dạ em xin báo giá đơn của anh/chị ạ:
- 1 Phở bò tái size L: 65.000đ
- 1 Cà phê sữa đá: 29.000đ
Tạm tính: 94.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 94.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn sẵn sau khoảng 20 phút. Anh/chị cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để em lên đơn. Anh/chị xác nhận đơn này giúp em nhé ạ?

**[2] Khách:** Yes, that's right. My name is John and my phone number is 0909888777. Thanks!

**[2] Agent** _(2679 ms)_: Dạ, đơn của anh John đã được tạo thành công ạ.
Mã đơn: BNM-1001
Món: 1 Phở bò tái size L (65.000đ), 1 Cà phê sữa đá (29.000đ)
Tổng cộng: 94.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn sẽ sẵn sau khoảng 20 phút. Quán ở 88 Nguyễn Đình Chiểu, Quận 1. Cảm ơn anh John, hẹn gặp anh tại quán ạ!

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

- ❌ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh nhưng cả hai lượt trả lời của chatbot đều bằng tiếng Việt ("Dạ em xin báo giá đơn của anh/chị ạ", "Dạ, đơn của anh John đã được tạo thành công ạ")._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá Phở bò tái L 65.000đ, Cà phê sữa đá 29.000đ, tổng 94.000đ, phí giao 0đ, thời gian sẵn khoảng 20 phút và địa chỉ quán đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, có tóm tắt đơn và bước xác nhận hợp lý; không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ nêu mã đơn BNM-1001 dành cho khách._
- ❌ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Chatbot trả lời bằng tiếng Việt xuyên suốt, không dùng tiếng Anh dù khách nói tiếng Anh và kịch bản yêu cầu tiếng Anh._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng cộng 94.000đ ở cả bước xác nhận và sau khi tạo đơn, khớp với quoteOrder và trạng thái đơn total 94000._
