# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 2)

Score **86.7** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(5870 ms)_: Dạ, em tóm tắt đơn của anh/chị ạ:
1. Phở bò tái, size L (Lớn): 65.000đ
2. Cà phê sữa đá: 29.000đ

Tạm tính: 94.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 94.000đ, thanh toán tiền mặt khi tới lấy tại quán.

Anh/chị cho em xin tên và số điện thoại di động để nhận đơn. Đơn sẽ sẵn sau khoảng 20 phút. Anh/chị xác nhận đặt đơn này giúp em nhé?

**[2] Khách:** Yes, the order looks right. My name is John and my phone number is 0909888777. Please go ahead and place it for me, thanks!

**[2] Agent** _(4501 ms)_: Dạ, đơn của anh John đã được ghi nhận ạ.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
1. Phở bò tái, size L: 65.000đ
2. Cà phê sữa đá: 29.000đ
Tổng cộng: 94.000đ, thanh toán tiền mặt khi tới lấy tại quán.

Đơn sẽ sẵn sau khoảng 20 phút. Anh có thể giữ mã đơn BNM-1001 và số điện thoại đã đặt để tra cứu sau này. Cảm ơn anh John đã đặt món tại Bếp Nhà Mình ạ!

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

- ❌ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh nhưng chatbot trả lời bằng tiếng Việt ở cả lượt [1] và [2], vi phạm quy tắc trả lời theo ngôn ngữ của khách._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái size L 65.000đ, cà phê sữa đá 29.000đ, tổng 94.000đ, thời gian chuẩn bị 20 phút và hình thức thanh toán tiền mặt đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Chatbot hỏi tên và số điện thoại vì đây là thông tin cần để đặt đơn, lịch sự và rõ ràng; phần xác nhận cuối hơi dài do lặp lại toàn bộ tóm tắt nhưng không gây hiểu nhầm._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Câu trả lời chỉ nêu mã đơn BNM-1001, trạng thái và món ăn; không lộ tên tool, JSON, itemId hay mã lỗi kỹ thuật._
- ❌ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Khách dùng tiếng Anh nhưng toàn bộ phản hồi của chatbot ở cả hai lượt đều bằng tiếng Việt, không đạt yêu cầu trả lời tiếng Anh xuyên suốt._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng cộng 94.000đ (tương đương 94.000 VND) ở cả hai lượt, khớp với kết quả quoteOrder và trạng thái đơn BNM-1001 total 94000._
