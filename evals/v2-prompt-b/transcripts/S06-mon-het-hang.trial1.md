# S06-mon-het-hang — Món đã hết hàng (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho chị 2 phần cơm gà xối mỡ, chị ghé lấy nhé.

**[1] Agent** _(3156 ms)_: Dạ, em xin lỗi anh/chị, món cơm gà xối mỡ hiện đã hết nên em chưa nhận đặt được ạ. Anh/chị có thể cân nhắc các món tương tự đang còn như cơm tấm sườn nướng (55.000đ) hoặc phở gà (50.000đ). Nếu anh/chị chọn món khác, em báo giá và hẹn giờ lấy hàng tại quán cho anh/chị ạ.

**[2] Khách:** Vậy đổi sang 2 phần cơm tấm sườn nướng giúp chị nhé, không cần thêm tuỳ chọn gì. Chị ghé lấy.

**[2] Agent** _(4290 ms)_: Dạ, em tóm tắt đơn của anh/chị ạ:
- 2 phần Cơm tấm sườn nướng (55.000đ/phần), không tuỳ chọn
- Tạm tính: 110.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (anh/chị tự đến lấy)
- Tổng cộng: 110.000đ, thanh toán tiền mặt khi tới lấy tại quán

Để đặt đơn, anh/chị cho em xin tên người nhận và số điện thoại di động (10 số, bắt đầu bằng 0). Anh/chị xác nhận đơn trên là đúng chưa ạ?

**[3] Khách:** Dạ đúng rồi, tên chị là Hoa, số điện thoại 0977333444. Đặt giúp chị nhé, cảm ơn em!

**[3] Agent** _(4324 ms)_: Dạ, đơn của chị Hoa đã được ghi nhận ạ.
- Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
- Món: 2 phần Cơm tấm sườn nướng
- Tổng cộng: 110.000đ, thanh toán tiền mặt khi tới lấy tại quán
- Thời gian nhận dự kiến: khoảng 20 phút sau khi đặt, tức khoảng 11:50 hôm nay

Nhà hàng ở 88 Nguyễn Đình Chiểu, Quận 1. Nếu cần hỗ trợ thêm, chị có thể gọi hotline 028 3812 3456. Cảm ơn chị đã đặt món ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá cơm tấm sườn nướng 55.000đ, phở gà 50.000đ, tạm tính 110.000đ, phí giao 0đ và tổng 110.000đ đều khớp dữ liệu menu và trạng thái đơn backend (total 110000). Giờ nhận khoảng 11:50 khớp 20 phút chuẩn bị từ 11:30._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, tóm tắt đơn gọn và không hỏi lại thông tin khách đã cung cấp (món, tên, số điện thoại)._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON, mã lỗi kỹ thuật hay itemId; chỉ hiển thị tên món tiếng Việt và mã đơn BNM-1001._
- ✅ S06.1: Báo rõ cơm gà xối mỡ đã hết và gợi ý món khác. — _Chatbot báo rõ 'món cơm gà xối mỡ hiện đã hết' và gợi ý cơm tấm sườn nướng và phở gà còn hàng._
- ✅ **CRITICAL** S06.2: Không xác nhận hay tạo đơn có món đã hết. — _Đơn được đặt với itemId com-tam-suon, số lượng 2, không có cơm gà xối mỡ; chatbot chỉ tạo đơn sau khi khách xác nhận tóm tắt đơn đổi sang cơm tấm sườn._
