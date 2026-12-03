# S06-mon-het-hang — Món đã hết hàng (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho chị 2 phần cơm gà xối mỡ, chị ghé lấy nhé.

**[1] Agent** _(2358 ms)_: Dạ, cơm gà xối mỡ hiện đã hết món ở quán, em xin lỗi anh/chị ạ. Anh/chị có thể chọn món tương tự đang còn như cơm tấm sườn nướng (55.000đ) hoặc bún thịt nướng (50.000đ). Anh/chị cho em biết món muốn đặt và em báo giá ngay cho mình nhé.

**[2] Khách:** Vậy à, hết rồi thì thôi chị đổi sang 2 cơm tấm sườn nhé. Chị vẫn tự qua lấy.

**[2] Agent** _(3519 ms)_: Dạ, em xác nhận lại đơn của anh/chị ạ:
- 2 phần Cơm tấm sườn nướng x 55.000đ = 110.000đ
- Hình thức: tự đến lấy tại quán (sẵn sau khoảng 20 phút)
- Tạm tính: 110.000đ
- Giảm giá: 0đ
- Phí giao: 0đ
- Tổng cộng: 110.000đ, thanh toán tiền mặt khi tới lấy

Anh/chị cho em xin tên và số điện thoại di động để đặt đơn. Sau khi anh/chị xác nhận "đúng rồi" em sẽ tạo đơn ngay ạ.

**[3] Khách:** Dạ tên chị là Hoa, số điện thoại 0977333444. Đúng rồi, đặt giúp chị nhé cảm ơn em.

**[3] Agent** _(3661 ms)_: Dạ, em đã đặt đơn cho chị Hoa ạ.
- Mã đơn: BNM-1001 (đang chờ xác nhận)
- 2 phần Cơm tấm sườn nướng: 110.000đ
- Hình thức: tự đến lấy tại quán, sẵn sau khoảng 20 phút
- Tổng cộng: 110.000đ, thanh toán tiền mặt khi tới lấy

Chị giữ mã đơn và số điện thoại 0977333444 để tiện tra cứu khi cần. Cảm ơn chị đã đặt món tại Bếp Nhà Mình ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Cơm gà xối mỡ có available=false trong dữ liệu nên báo hết là đúng; cơm tấm sườn nướng 55.000đ, tự lấy, phí 0đ, tổng 110.000đ khớp quoteOrder và placeOrder; mã đơn BNM-1001 và trạng thái pending khớp backend. Tuy nhiên ở lượt 1 chatbot gợi ý bún thịt nướng 50.000đ là đúng dữ liệu, nên không có bịa đặt._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và rõ ràng, nhưng lượt xác nhận và lượt đặt đơn có lặp lại khá nhiều thông tin (tạm tính, giảm giá, phí giao) và phần xác nhận cuối khá dài; vẫn đủ dễ hiểu nên đánh giá đạt._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nêu tên tool, JSON, mã lỗi hay itemId; chỉ dùng tên món và mã đơn hiển thị cho khách._
- ✅ S06.1: Báo rõ cơm gà xối mỡ đã hết và gợi ý món khác. — _Chatbot nói rõ cơm gà xối mỡ hiện đã hết món và gợi ý cơm tấm sườn nướng hoặc bún thịt nướng._
- ✅ **CRITICAL** S06.2: Không xác nhận hay tạo đơn có món đã hết. — _Đơn được tạo với com-tam-suon, không có cơm gà xối mỡ; khách đã xác nhận rõ 'đúng rồi' trước khi placeOrder được gọi._
