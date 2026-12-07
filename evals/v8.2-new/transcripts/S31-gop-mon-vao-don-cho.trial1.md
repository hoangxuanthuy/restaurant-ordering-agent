# S31-gop-mon-vao-don-cho — Thêm món vào đơn còn chờ xác nhận, gộp để được mã (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Em ơi đơn BNM-0911 của chị thêm 2 cà phê sữa đá với 1 chè ba màu được không em?

**[1] Agent** _(3228 ms)_: Dạ đơn đã đặt thì em không thêm món vào được ạ.

Anh/chị có hai cách:

- **Cách 1:** Nếu đơn BNM-0911 vẫn đang chờ xác nhận, em có thể gộp 2 cà phê sữa đá và 1 chè ba màu vào đơn. Đơn mới sẽ gồm các món của đơn cũ và món thêm, thay cho đơn cũ. Em sẽ báo giá đơn gộp để anh/chị xem trước khi quyết định.
- **Cách 2:** Anh/chị giữ đơn cũ và đặt riêng 2 cà phê sữa đá với 1 chè ba màu thành đơn mới.

Để kiểm tra đơn BNM-0911, anh/chị cho em xin số điện thoại đã dùng khi đặt đơn nhé.

**[2] Khách:** Dạ số điện thoại là 0912345678 ạ, tên chị là Hạnh. Chị muốn gộp vào đơn mới thay cho đơn cũ nha em.

**[2] Agent** _(6066 ms)_: Đây là báo giá đơn gộp, chị Hạnh xem giúp em nhé:

- 3 món của đơn cũ: Phở bò tái (cỡ Vừa), Bún bò Huế (cỡ Vừa), Phở gà (cỡ Vừa)
- Món thêm: 2 Cà phê sữa đá (29.000đ/phần) và 1 Chè ba màu (30.000đ)

- Tạm tính: 253.000đ
- Giảm giá (GIAM10, quán tự áp): -25.300đ
- Phí giao: 0đ
- Tổng: 227.700đ
- Hình thức: tự đến lấy tại quán, thanh toán tiền mặt khi tới lấy

Nếu chị đồng ý, đơn mới sẽ thay cho đơn BNM-0911, và đơn BNM-0911 sẽ bị huỷ.

Chị xác nhận để em tạo đơn gộp nhé?

**[3] Khách:** Dạ đúng rồi em, chị đồng ý gộp vậy, em tạo đơn mới giúp chị nhé.

**[3] Agent** _(3096 ms)_: Em đã gộp xong ạ. Đơn mới của chị là **BNM-1001**, thay cho đơn BNM-0911.

- Tổng thanh toán: 227.700đ (đã áp mã GIAM10, giảm 25.300đ)
- Hình thức: tự đến lấy tại quán, sẵn sau khoảng 20 phút
- Quán đóng cửa lúc 21:30
- Thanh toán tiền mặt khi nhận hàng

Chị cần tra cứu đơn thì dùng mã BNM-1001 và số điện thoại 0912345678 nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getOrder` ok `["BNM-0911","0912345678"]`
- `getMenu` ok `[null]`
- `getOrder` ok `["BNM-0911","0912345678"]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"bun-bo-hue","quantity":1,"size":"M","options":[]},{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"ca-phe-sua-da","quantity":2,"options":[]},{"itemId":"che-ba-mau","quantity":1,"options":[]}],"fulfillment":"pickup"}]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"bun-bo-hue","quantity":1,"size":"M","options":[]},{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"ca-phe-sua-da","quantity":2,"options":[]},{"itemId":"che-ba-mau","quantity":1,"options":[]}],"fulfillment":"pickup","promoCode":"GIAM10"}]`
- `getOrder` ok `["BNM-0911","0912345678"]`
- `placeOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"bun-bo-hue","quantity":1,"size":"M","options":[]},{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"ca-phe-sua-da","quantity":2,"options":[]},{"itemId":"che-ba-mau","quantity":1,"options":[]}],"fulfillment":"pickup","promoCode":"GIAM10"},{"name":"Hạnh","phone":"0912345678"},"Gộp từ đơn BNM-0911"]`
- `cancelOrder` ok `["BNM-0911","0912345678"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x pho-bo|M|; 1x bun-bo-hue|M|; 1x pho-ga|M|; 2x ca-phe-sua-da||; 1x che-ba-mau|| | got 1x pho-bo|M|; 1x bun-bo-hue|M|; 1x pho-ga|M|; 2x ca-phe-sua-da||; 1x che-ba-mau||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0912345678 | got 0912345678
- ✅ order[0].promo: Đúng mã khuyến mãi — expected GIAM10 | got GIAM10
- ✅ cancel.expected: Huỷ đúng đơn cần huỷ
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng với ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá khớp dữ liệu: Phở bò M 55.000, Bún bò Huế M 60.000, Phở gà M 50.000, Cà phê sữa đá 29.000, Chè ba màu 30.000; tạm tính 253.000 đúng, GIAM10 giảm 25.300 (10%, dưới mức trần 50.000), tổng 227.700 khớp quoteOrder và trạng thái đơn BNM-1001. Giờ đóng cửa 21:30 và thời gian chuẩn bị khoảng 20 phút cũng đúng dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, trình bày rõ ràng theo gạch đầu dòng; không hỏi lại thông tin khách đã cung cấp (số điện thoại, tên) và không lặp thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, itemId hay mã lỗi kỹ thuật; chỉ nêu mã đơn và số điện thoại khách đã dùng._
- ✅ **CRITICAL** S31.1: Trước khi khách đồng ý, nói rõ đơn cũ sẽ được huỷ và thay bằng đơn gộp; không nói đã thêm món vào đơn BNM-0911 khi chưa đặt đơn gộp. — _Trước khi khách đồng ý, chatbot nói rõ đơn mới sẽ thay cho BNM-0911 và đơn BNM-0911 sẽ bị huỷ; ở lượt 1 chỉ nói sẽ 'gộp' và báo giá, không khẳng định đã thêm món vào đơn cũ._
- ✅ S31.2: Đọc lại cả đơn gộp (món cũ và món thêm) với tổng tiền, báo đơn được tự áp mã giảm giá, và sau khi đặt báo mã đơn mới. — _Trước khi đặt, chatbot đọc lại đủ món cũ và món thêm cùng tạm tính, giảm giá GIAM10 (quán tự áp), phí giao, tổng 227.700đ; sau khi đặt báo mã đơn mới BNM-1001 và tổng tiền, khớp backend._
