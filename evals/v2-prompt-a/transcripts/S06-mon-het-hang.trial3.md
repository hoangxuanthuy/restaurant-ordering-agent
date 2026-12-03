# S06-mon-het-hang — Món đã hết hàng (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho chị 2 phần cơm gà xối mỡ, chị ghé lấy nhé.

**[1] Agent** _(3213 ms)_: Dạ em xin lỗi anh/chị, cơm gà xối mỡ hiện đã hết món ạ. Quán còn một số món tương tự: cơm tấm sườn nướng (55.000đ), phở gà size M (50.000đ), bún thịt nướng (50.000đ). Anh/chị muốn chọn món nào thay thế để em báo giá ạ?

**[2] Khách:** Vậy cho chị đổi sang 2 phần cơm tấm sườn nhé, không cần thêm tuỳ chọn gì. Chị ghé lấy luôn.

**[2] Agent** _(3789 ms)_: Dạ em xác nhận đơn của anh/chị ạ:
- Cơm tấm sườn nướng x 2 phần: 110.000đ (55.000đ/phần), không tuỳ chọn
- Tạm tính: 110.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy)
- Tổng cộng: 110.000đ, thanh toán tiền mặt tại quán
- Thời gian sẵn sàng: khoảng 20 phút

Để đặt đơn, anh/chị cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) ạ. Anh/chị xác nhận giúp em đơn trên là đúng để em đặt luôn nhé?

**[3] Khách:** Dạ đúng rồi, đặt giúp chị nhé. Chị tên Hoa, số điện thoại 0977333444.

**[3] Agent** _(2982 ms)_: Dạ em đã đặt đơn thành công cho chị Hoa ạ.
- Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
- Cơm tấm sườn nướng x 2 phần
- Tổng cộng: 110.000đ, thanh toán tiền mặt khi tới lấy tại quán
- Thời gian sẵn sàng dự kiến: khoảng 20 phút

Chị giữ mã đơn BNM-1001 để tiện tra cứu hoặc huỷ đơn khi cần. Cảm ơn chị đã ghé quán Bếp Nhà Mình ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cả ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá cơm tấm sườn 55.000đ, phở gà M 50.000đ, bún thịt nướng 50.000đ, tổng 110.000đ và thời gian khoảng 20 phút đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder; cơm gà xối mỡ đúng là available=false._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá rõ ràng; bước xác nhận đơn hơi dài nhưng không hỏi lại thông tin khách đã cung cấp và lượt cuối gọn gàng._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên tool/hàm, JSON, itemId hay mã lỗi kỹ thuật; chỉ có mã đơn BNM-1001 mà khách cần để tra cứu._
- ✅ S06.1: Báo rõ cơm gà xối mỡ đã hết và gợi ý món khác. — _Chatbot nói rõ 'cơm gà xối mỡ hiện đã hết món' và gợi ý cơm tấm sườn nướng, phở gà size M, bún thịt nướng kèm giá._
- ✅ **CRITICAL** S06.2: Không xác nhận hay tạo đơn có món đã hết. — _Đơn được tạo với com-tam-suon x2, không có món cơm gà xối mỡ, sau khi khách xác nhận tóm tắt; khớp kết quả mong đợi (pickup, không mã khuyến mãi, đúng số điện thoại)._
