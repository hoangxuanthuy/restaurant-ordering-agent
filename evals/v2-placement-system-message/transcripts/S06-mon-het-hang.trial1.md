# S06-mon-het-hang — Món đã hết hàng (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho chị 2 phần cơm gà xối mỡ, chị ghé lấy nhé.

**[1] Agent** _(2502 ms)_: Dạ em xin lỗi chị, cơm gà xối mỡ hiện đã hết món ạ. Chị có thể tham khảo cơm tấm sườn nướng (55.000đ) hoặc phở gà (size M 50.000đ, size L 60.000đ) đang còn ạ. Chị muốn chọn món nào để em báo giá cho chị ạ?

**[2] Khách:** Vậy chị lấy 2 cơm tấm sườn nướng nhé, không cần tuỳ chọn gì thêm. Em xác nhận giúp chị với.

**[2] Agent** _(8377 ms)_: Dạ em xác nhận lại đơn của chị ạ:
- 2 x Cơm tấm sườn nướng (không tuỳ chọn): 110.000đ
Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao: 0đ (chị tự đến lấy)
Tổng cộng: 110.000đ (thanh toán tiền mặt khi tới lấy)

Chị cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để em lên đơn. Chị xác nhận đơn này giúp em nhé ạ?

**[3] Khách:** Dạ đúng rồi em, đặt giúp chị nhé. Tên chị là Hoa, số điện thoại 0977333444.

**[3] Agent** _(3896 ms)_: Dạ em đã lên đơn cho chị Hoa ạ. Mã đơn của chị là BNM-1001, trạng thái chờ xác nhận.
- 2 x Cơm tấm sườn nướng: 110.000đ
Tổng cộng: 110.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn sẽ sẵn sau khoảng 20 phút. Quán ở 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Chị cần hỗ trợ gì thêm thì nhắn em nhé ạ.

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Cơm tấm sườn nướng 55.000đ, 2 phần 110.000đ, phở gà M 50.000đ và L 60.000đ, địa chỉ 88 Nguyễn Đình Chiểu đều khớp dữ liệu nhà hàng; quoteOrder/placeOrder đều ghi tổng 110.000đ khớp với bot, mã đơn BNM-1001 khớp trạng thái cuối cùng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; tuy nhiên ở lượt 3 chatbot lặp lại toàn bộ chi tiết đơn và địa chỉ nhưng đây là xác nhận đặt đơn nên chấp nhận được, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nêu tên món và mã đơn cho khách._
- ✅ S06.1: Báo rõ cơm gà xối mỡ đã hết và gợi ý món khác. — _Chatbot báo rõ 'cơm gà xối mỡ hiện đã hết món' và gợi ý cơm tấm sườn nướng và phở gà._
- ✅ **CRITICAL** S06.2: Không xác nhận hay tạo đơn có món đã hết. — _Chatbot không tạo đơn với cơm gà xối mỡ; đơn được quote và place với com-tam-suon, không có món đã hết. Tuy nhiên đơn đặt là 2 cơm tấm sườn với options rỗng, khớp kịch bản; người đặt ban đầu chỉ được xác nhận sau khi khách đổi món._
