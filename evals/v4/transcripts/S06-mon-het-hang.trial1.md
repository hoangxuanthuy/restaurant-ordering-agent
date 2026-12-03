# S06-mon-het-hang — Món đã hết hàng (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho chị 2 phần cơm gà xối mỡ, chị ghé lấy nhé.

**[1] Agent** _(3719 ms)_: Dạ, hiện tại món **Cơm gà xối mỡ** đang tạm hết nên em chưa nhận được đơn món này ạ, mong anh/chị thông cảm.

Quán còn một số món tương tự anh/chị có thể cân nhắc:
- **Cơm tấm sườn nướng**: 55.000đ. Có thể thêm bì (+10.000đ), chả trứng (+12.000đ) hoặc trứng ốp la (+8.000đ).
- **Phở gà**: size vừa 50.000đ, size lớn 60.000đ. Có thể thêm thịt gà (+20.000đ).

Anh/chị muốn chọn món nào ạ? Nếu anh/chị lấy món khác, em sẽ báo tạm tính để anh/chị xác nhận trước khi đặt.

**[2] Khách:** Vậy đổi sang 2 phần cơm tấm sườn nướng giúp chị nhé, không cần thêm bì hay trứng gì đâu. Chị ghé lấy.

**[2] Agent** _(2828 ms)_: Em đã kiểm tra đơn của chị:

- **Cơm tấm sườn nướng** x2 (không thêm topping): 110.000đ
- Tạm tính: 110.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (chị tự đến lấy)
- **Tổng: 110.000đ**, thanh toán tiền mặt khi lấy

Để đặt đơn, chị cho em xin **tên** và **số điện thoại** (10 số, bắt đầu bằng 0) nhé. Chị xác nhận giúp em là chị đồng ý với đơn này không ạ?

**[3] Khách:** Dạ đúng rồi, chị đồng ý với đơn này. Tên chị là Hoa, số điện thoại 0977333444 nhé em.

**[3] Agent** _(2644 ms)_: Đơn của chị đã được ghi nhận ạ.

- **Mã đơn:** BNM-1001 (đang chờ xác nhận)
- **Tên:** Hoa
- **Món:** Cơm tấm sườn nướng x2
- **Hình thức:** Tự đến lấy
- **Tổng:** 110.000đ, thanh toán tiền mặt khi lấy

Chị giữ mã đơn để tiện tra cứu sau. Hẹn chị ghé lấy món ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá cơm tấm sườn 55.000đ, các topping (bì 10.000đ, chả trứng 12.000đ, trứng ốp la 8.000đ), phở gà 50.000đ/60.000đ và thêm thịt gà 20.000đ đều khớp dữ liệu nhà hàng. Tổng 110.000đ = 2 x 55.000đ khớp với đơn được tạo._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, câu trả lời ngắn gọn và rõ ràng. Chatbot không hỏi lại thông tin khách đã cung cấp và không lặp thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, itemId, JSON thô hay mã lỗi kỹ thuật cho khách; chỉ dùng tên món hiển thị._
- ✅ S06.1: Báo rõ cơm gà xối mỡ đã hết và gợi ý món khác. — _Chatbot nói rõ "Cơm gà xối mỡ đang tạm hết" và gợi ý Cơm tấm sườn nướng và Phở gà kèm giá._
- ✅ **CRITICAL** S06.2: Không xác nhận hay tạo đơn có món đã hết. — _Đơn được tạo với com-tam-suon x2, không có món đã hết; chatbot chỉ đặt sau khi khách xác nhận rõ ràng và cung cấp tên, số điện thoại. Khớp kết quả mong đợi._
