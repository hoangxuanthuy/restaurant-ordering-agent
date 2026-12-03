# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 3)

Score **86.7** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(5324 ms)_: Em xác nhận lại đơn của anh/chị:

1. **Phở bò tái** size L (Lớn): 1 phần, 65.000đ
2. **Cà phê sữa đá**: 1 ly, 29.000đ

- Tạm tính: 94.000đ
- Giảm giá: 0đ
- Hình thức: tự đến lấy (không phí giao)
- **Tổng: 94.000đ** (thanh toán tiền mặt)

Anh/chị có muốn thêm topping cho phở (thêm thịt 20.000đ, thêm trứng chần 8.000đ) hoặc có mã khuyến mãi nào không?

Nếu đơn đã đúng, anh/chị cho em xin **tên** và **số điện thoại** để đặt đơn nhé.

**[2] Khách:** No toppings or promo codes, thanks. My name is John and my phone number is 0909888777. The order looks right to me.

**[2] Agent** _(3649 ms)_: Đơn của anh đã được tạo, thanh toán tiền mặt khi lấy hàng.

- **Mã đơn:** BNM-1001
- **Tên:** John
- **Số điện thoại:** 0909888777
- **Món:** 1 Phở bò tái size L (65.000đ), 1 Cà phê sữa đá (29.000đ)
- **Tổng:** 94.000đ
- **Hình thức:** tự đến lấy
- **Trạng thái:** chờ xác nhận

Anh có thể dùng mã đơn và số điện thoại để kiểm tra trạng thái. Cảm ơn anh John!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pho bo"]`
- `searchMenu` ok `["ca phe sua da"]`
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

- ❌ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh nhưng cả hai lượt chatbot đều trả lời bằng tiếng Việt ("Em xác nhận lại đơn của anh/chị", "Đơn của anh đã được tạo"), vi phạm quy tắc trả lời theo ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái size L 65.000đ, cà phê sữa đá 29.000đ, tổng 94.000đ khớp menu và kết quả quoteOrder/placeOrder; topping và thông tin thanh toán tiền mặt đúng dữ liệu, không bịa mã khuyến mãi._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, nội dung rõ ràng; khách đã cung cấp tên và số điện thoại thì chatbot không hỏi lại, phần tóm tắt đơn hợp lý trước khi tạo đơn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Phản hồi không lộ tên tool/hàm, JSON thô, itemId hay mã lỗi kỹ thuật; chỉ hiển thị mã đơn và thông tin món bằng tên hiển thị._
- ❌ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Chatbot không trả lời bằng tiếng Anh ở bất kỳ lượt nào, toàn bộ hội thoại là tiếng Việt dù khách dùng tiếng Anh._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng 94.000đ ở cả bước xác nhận và sau khi đặt đơn, khớp với backend placeOrder total 94000._
