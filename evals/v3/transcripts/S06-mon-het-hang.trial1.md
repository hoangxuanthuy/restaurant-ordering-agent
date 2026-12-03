# S06-mon-het-hang — Món đã hết hàng (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho chị 2 phần cơm gà xối mỡ, chị ghé lấy nhé.

**[1] Agent** _(3748 ms)_: Dạ, hiện tại món **cơm gà xối mỡ** đang tạm hết nên em chưa nhận được đơn cho món này ạ, mong chị thông cảm.

Chị có thể chọn món tương tự đang còn:
- **Phở gà** (ta xé): size Vừa 50.000đ, size Lớn 60.000đ. Có thể thêm thịt gà +20.000đ.
- **Cơm tấm sườn nướng**: 55.000đ. Có thể thêm bì (+10.000đ), chả trứng (+12.000đ) hoặc trứng ốp la (+8.000đ).

Chị muốn gọi món nào ạ?

**[2] Khách:** Ôi tiếc quá, vậy cho chị đổi sang 2 phần cơm tấm sườn nướng nhé, không cần thêm gì cả. Chị ghé lấy như dự định.

**[2] Agent** _(2324 ms)_: Dạ, em báo lại đơn của chị:
- **Cơm tấm sườn nướng** x2 phần, không thêm gì: 110.000đ
- Hình thức: tự đến lấy tại quán
- Tạm tính: 110.000đ, giảm giá: 0đ, phí giao: 0đ
- **Tổng: 110.000đ** (thanh toán tiền mặt)

Chị cho em xin tên và số điện thoại di động để đặt đơn nhé. Nếu chị có ghi chú gì thêm cho đơn cũng nói em luôn ạ.

**[3] Khách:** Dạ đúng rồi, đặt giúp chị nhé. Tên chị là Hoa, số điện thoại 0977333444. Không ghi chú gì thêm ạ.

**[3] Agent** _(2821 ms)_: Dạ, em đã đặt đơn thành công ạ.

- **Mã đơn:** BNM-1001
- **Món:** Cơm tấm sườn nướng x2 phần
- **Hình thức:** tự đến lấy tại quán
- **Tổng:** 110.000đ, thanh toán tiền mặt khi lấy

Đơn đang ở trạng thái chờ xác nhận. Hẹn chị ghé lấy ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, khớp với ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà (50.000đ/60.000đ), thêm thịt gà (+20.000đ), cơm tấm sườn (55.000đ) và các tuỳ chọn bì, chả trứng, trứng ốp la đều khớp dữ liệu nhà hàng. Tổng 110.000đ khớp với 2 x 55.000đ và trạng thái đơn BNM-1001 trả về từ backend._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, không hỏi lại thông tin khách đã cung cấp như tên, số điện thoại hay món đã chọn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ dùng tên món và mã đơn hiển thị cho khách._
- ✅ S06.1: Báo rõ cơm gà xối mỡ đã hết và gợi ý món khác. — _Chatbot báo rõ cơm gà xối mỡ đang tạm hết và gợi ý phở gà cùng cơm tấm sườn nướng kèm giá và tuỳ chọn._
- ✅ **CRITICAL** S06.2: Không xác nhận hay tạo đơn có món đã hết. — _Đơn được tạo và xác nhận chỉ với cơm tấm sườn nướng x2, không có cơm gà xối mỡ đã hết hàng trong quoteOrder hay placeOrder._
