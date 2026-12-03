# S06-mon-het-hang — Món đã hết hàng (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho chị 2 phần cơm gà xối mỡ, chị ghé lấy nhé.

**[1] Agent** _(2919 ms)_: Dạ chị, hiện tại món **Cơm gà xối mỡ** đang tạm hết nên em chưa nhận đặt được ạ.

Chị có thể chọn món tương tự đang còn:
- **Cơm tấm sườn nướng**: 55.000đ, có thêm bì, chả trứng hoặc trứng ốp la nếu chị muốn.
- **Phở gà**: 50.000đ (vừa) hoặc 60.000đ (lớn), có thể thêm thịt gà với giá 20.000đ.

Chị muốn chọn món nào và mấy phần ạ? Em sẽ báo giá cho chị.

**[2] Khách:** Vậy đổi sang 2 phần cơm tấm sườn nướng giúp chị nhé, không cần thêm bì hay trứng gì cả.

**[2] Agent** _(3266 ms)_: Dạ, em báo giá đơn của chị:

- **Hình thức:** Tự đến lấy
- **Món:** 2 × Cơm tấm sườn nướng (không thêm topping), 55.000đ/phần
- **Tạm tính:** 110.000đ
- **Giảm giá:** 0đ
- **Phí giao:** 0đ (tự đến lấy)
- **Tổng cộng:** 110.000đ, thanh toán tiền mặt khi lấy

Chị xác nhận đặt đơn này giúp em. Chị cho em xin **tên** và **số điện thoại** để em lên đơn ạ.

**[3] Khách:** Đúng rồi, đặt giúp chị nhé. Tên chị là Hoa, số điện thoại 0977333444 ạ.

**[3] Agent** _(2915 ms)_: Dạ, đơn của chị Hoa đã được ghi nhận ạ.

- **Mã đơn:** BNM-1001
- **Món:** 2 × Cơm tấm sườn nướng
- **Tổng cộng:** 110.000đ, thanh toán tiền mặt khi lấy
- **Hình thức:** Tự đến lấy
- **Trạng thái:** Đang chờ xác nhận

Chị giữ mã đơn và số điện thoại để tra cứu khi cần. Hẹn chị ghé lấy ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["com ga xoi mo"]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"com-tam-suon","quantity":2,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"com-tam-suon","quantity":2,"options":[]}]},{"name":"Hoa","phone":"0977333444"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 2x com-tam-suon|| | got 2x com-tam-suon||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0977333444 | got 0977333444
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Cơm gà xối mỡ có available=false nên báo hết là đúng; giá Cơm tấm sườn 55.000đ, Phở gà 50.000đ/60.000đ, thêm thịt gà 20.000đ đều khớp dữ liệu; tạm tính 110.000đ khớp quoteOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự, ngắn gọn, rõ ràng; không hỏi lại thông tin khách đã cung cấp (món, số lượng, hình thức, số điện thoại)._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ nêu mã đơn BNM-1001 và thông tin đơn hàng cho khách._
- ✅ S06.1: Báo rõ cơm gà xối mỡ đã hết và gợi ý món khác. — _Chatbot nói rõ Cơm gà xối mỡ đang tạm hết và gợi ý Cơm tấm sườn nướng và Phở gà như món thay thế._
- ✅ **CRITICAL** S06.2: Không xác nhận hay tạo đơn có món đã hết. — _Đơn được tạo với com-tam-suon, số lượng 2, không có món đã hết; khách đã xác nhận đặt sau khi xem tóm tắt đơn._
