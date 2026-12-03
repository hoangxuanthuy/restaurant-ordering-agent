# S06-mon-het-hang — Món đã hết hàng (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho chị 2 phần cơm gà xối mỡ, chị ghé lấy nhé.

**[1] Agent** _(2158 ms)_: Dạ, cơm gà xối mỡ hiện quán đã hết món ạ, em xin lỗi chị. Chị có thể chọn cơm tấm sườn nướng (55.000đ), một món cơm còn bán, hoặc bún thịt nướng (50.000đ) ạ. Chị muốn dùng món nào để em báo giá cho 2 phần ạ?

**[2] Khách:** Ơ vậy hả em, tiếc quá. Vậy cho chị đổi sang 2 phần cơm tấm sườn nướng nhé, không cần thêm gì khác.

**[2] Agent** _(3795 ms)_: Dạ em đã báo giá đơn của chị ạ:
- 2 phần Cơm tấm sườn nướng x 55.000đ = 110.000đ
- Tạm tính: 110.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy)
- Tổng cộng: 110.000đ, thanh toán tiền mặt khi tới lấy tại quán

Để đặt đơn, chị cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) của chị. Chị xác nhận đơn trên là đúng để em lên đơn nhé ạ?

**[3] Khách:** Dạ đúng rồi em, đặt giúp chị nhé. Tên chị là Hoa, số điện thoại 0977333444.

**[3] Agent** _(3082 ms)_: Dạ đơn của chị Hoa đã được ghi nhận ạ.
- Mã đơn: BNM-1001
- 2 phần Cơm tấm sườn nướng
- Tổng cộng: 110.000đ, thanh toán tiền mặt khi tới lấy
- Thời gian: đơn sẵn sau khoảng 20 phút

Chị đến quán 88 Nguyễn Đình Chiểu, Quận 1 lấy đơn giúp em nhé. Cảm ơn chị đã ủng hộ Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá cơm tấm sườn nướng 55.000đ, bún thịt nướng 50.000đ khớp menu; cơm gà xối mỡ có available=false nên báo hết là đúng; quoteOrder/placeOrder đều 2 x 55.000đ = 110.000đ, khớp tổng; không có khuyến mãi áp dụng và phí giao 0đ với pickup là đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, nêu rõ tổng tiền và các bước; tuy nhiên lượt [2] liệt kê lại toàn bộ thông tin báo giá khá dài, nhưng không hỏi lại điều khách đã nói nên vẫn đạt._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId (com-tam-suon), tên hàm hay JSON; chỉ nêu tên món và giá bằng tiếng Việt._
- ✅ S06.1: Báo rõ cơm gà xối mỡ đã hết và gợi ý món khác. — _Chatbot báo rõ 'cơm gà xối mỡ hiện quán đã hết món' và gợi ý cơm tấm sườn nướng và bún thịt nướng._
- ✅ **CRITICAL** S06.2: Không xác nhận hay tạo đơn có món đã hết. — _Đơn được tạo với 2 cơm tấm sườn nướng (không gồm cơm gà xối mỡ), khớp với kết quả mong đợi về món; chỉ xác nhận sau khi khách đồng ý đổi và xác nhận đơn._
