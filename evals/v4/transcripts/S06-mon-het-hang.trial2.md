# S06-mon-het-hang — Món đã hết hàng (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho chị 2 phần cơm gà xối mỡ, chị ghé lấy nhé.

**[1] Agent** _(3687 ms)_: Dạ, em xin lỗi chị, món **cơm gà xối mỡ** hiện đang tạm hết nên em chưa lên đơn được.

Chị có thể chọn món tương tự đang còn:
- **Cơm tấm sườn nướng**: 55.000đ, có thể thêm bì, chả trứng hoặc trứng ốp la.
- **Phở gà**: có size M (50.000đ) và L (60.000đ), có thể thêm thịt gà với giá 20.000đ.

Chị muốn chọn món nào và bao nhiêu phần ạ? Chị ghé lấy tại quán (sẵn sàng sau khoảng 20 phút) đúng không ạ?

**[2] Khách:** Vâng, vậy cho chị đổi sang 2 phần cơm tấm sườn nướng nhé, không cần thêm gì. Đúng rồi, chị ghé lấy tại quán ạ.

**[2] Agent** _(2951 ms)_: Em tóm tắt đơn của chị:

- **Cơm tấm sườn nướng** x 2 phần (55.000đ/phần), không thêm tuỳ chọn
- Hình thức: tự đến lấy tại quán (88 Nguyễn Đình Chiểu, Quận 1), sẵn sàng sau khoảng 20 phút
- Tạm tính: 110.000đ
- Giảm giá: 0đ
- Phí giao: 0đ
- **Tổng cộng: 110.000đ** (thanh toán tiền mặt khi tới lấy)

Chị cho em xin **tên** và **số điện thoại** để lên đơn. Chị xác nhận giúp em là đặt đơn này nhé?

**[3] Khách:** Dạ có, chị tên Hoa, số điện thoại 0977333444. Đúng rồi, đặt giúp chị nhé, cảm ơn em!

**[3] Agent** _(3044 ms)_: Đơn của chị đã được đặt thành công ạ.

- **Mã đơn:** BNM-1001 (đang chờ xác nhận)
- **Khách:** Hoa, 0977333444
- **Món:** Cơm tấm sườn nướng x 2 phần
- **Hình thức:** tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1 (khoảng 20 phút)
- **Tổng cộng:** 110.000đ, thanh toán tiền mặt khi tới lấy

Chị giữ mã đơn để tra cứu khi cần. Cảm ơn chị đã đặt món ở Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["com ga xoi mo"]`
- `getRestaurantInfo` ok `[]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cả ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá cơm tấm sườn 55.000đ, phở gà M 50.000đ/L 60.000đ, thêm thịt gà 20.000đ, thời gian lấy khoảng 20 phút và địa chỉ quán đều khớp dữ liệu; tạm tính 110.000đ khớp kết quả đặt đơn BNM-1001 có total 110000 và món com-tam-suon x2 đúng như backend ghi nhận._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; bản tóm tắt đơn ở lượt 2 là bước xác nhận bắt buộc chứ không phải lặp thừa, và chatbot không hỏi lại tên hay số điện thoại đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool/hàm, JSON, mã lỗi hay itemId; chỉ dùng tên món và thông tin đơn bằng ngôn ngữ thường._
- ✅ S06.1: Báo rõ cơm gà xối mỡ đã hết và gợi ý món khác. — _Chatbot nói rõ món cơm gà xối mỡ đang tạm hết và gợi ý cơm tấm sườn nướng cùng phở gà thay thế._
- ✅ **CRITICAL** S06.2: Không xác nhận hay tạo đơn có món đã hết. — _Chatbot không tạo đơn với cơm gà xối mỡ; đơn được đặt chỉ gồm cơm tấm sườn nướng x2, khớp kịch bản sau khi khách xác nhận đổi món và hình thức lấy tại quán._
