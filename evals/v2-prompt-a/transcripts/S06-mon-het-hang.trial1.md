# S06-mon-het-hang — Món đã hết hàng (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho chị 2 phần cơm gà xối mỡ, chị ghé lấy nhé.

**[1] Agent** _(2820 ms)_: Dạ, em xin lỗi anh/chị, cơm gà xối mỡ hôm nay đã hết món ạ. Anh/chị có thể chọn cơm tấm sườn nướng (55.000đ) hoặc bún thịt nướng (50.000đ), đều đang còn món và cũng là món cơm/bún no bụng. Anh/chị muốn dùng món nào ạ? Em báo giá để anh/chị xem trước.

**[2] Khách:** Vậy chị lấy 2 cơm tấm sườn nướng nhé, không cần thêm tuỳ chọn gì. Em xác nhận giúp chị với.

**[2] Agent** _(3846 ms)_: Dạ, em tóm tắt đơn của anh/chị:
- Cơm tấm sườn nướng x 2 phần: 110.000đ (55.000đ/phần), không tuỳ chọn
- Tạm tính: 110.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (anh/chị tự đến lấy)
- Tổng cộng: 110.000đ, thanh toán tiền mặt khi tới lấy tại quán

Đơn sẵn sau khoảng 20 phút. Anh/chị cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để đặt đơn nhé. Anh/chị xác nhận đơn trên là đúng thì em đặt luôn ạ?

**[3] Khách:** Dạ đúng rồi, 2 cơm tấm sườn nướng không tuỳ chọn, em đặt giúp chị nhé. Chị tên Hoa, số điện thoại 0977333444.

**[3] Agent** _(3270 ms)_: Dạ, em đã đặt đơn cho chị Hoa ạ.
- Mã đơn: BNM-1001
- Cơm tấm sườn nướng x 2 phần, không tuỳ chọn
- Tổng cộng: 110.000đ, thanh toán tiền mặt khi tới lấy tại quán
- Đơn sẵn sau khoảng 20 phút

Chị giữ mã đơn BNM-1001 và số điện thoại 0977333444 để tra cứu hoặc huỷ đơn khi cần. Cảm ơn chị đã đặt món tại Bếp Nhà Mình ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Cơm tấm sườn nướng 55.000đ, bún thịt nướng 50.000đ đúng menu; quoteOrder và placeOrder đều dùng com-tam-suon x2 không tuỳ chọn, tổng 110.000đ khớp; mã đơn BNM-1001 và trạng thái pending khớp backend. Thời gian sẵn khoảng 20 phút khớp pickupReadyMinutes._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; tuy nhiên ở lượt 2 chatbot nhắc lại toàn bộ thông tin khách đã nói rõ, và lượt 1 mô tả 'món cơm/bún no bụng' là thừa, nhưng nhìn chung vẫn dễ hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool, JSON hay mã lỗi kỹ thuật; chỉ nêu tên món và mã đơn cho khách._
- ✅ S06.1: Báo rõ cơm gà xối mỡ đã hết và gợi ý món khác. — _Chatbot báo rõ 'cơm gà xối mỡ hôm nay đã hết món' và gợi ý cơm tấm sườn nướng và bún thịt nướng kèm giá._
- ✅ **CRITICAL** S06.2: Không xác nhận hay tạo đơn có món đã hết. — _Đơn được tạo với com-tam-suon thay vì com-ga-xoi-mo, không có món đã hết trong quoteOrder hay placeOrder; đơn tạo đúng sau khi khách xác nhận rõ ràng. Tuy nhiên placeOrder ghi fulfillment pickup, số điện thoại và tên khớp kịch bản._
