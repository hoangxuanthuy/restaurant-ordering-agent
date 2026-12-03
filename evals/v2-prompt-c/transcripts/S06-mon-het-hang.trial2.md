# S06-mon-het-hang — Món đã hết hàng (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho chị 2 phần cơm gà xối mỡ, chị ghé lấy nhé.

**[1] Agent** _(2313 ms)_: Dạ em xin lỗi chị, món cơm gà xối mỡ hiện đã hết ạ. Chị có thể chọn món tương tự đang còn như Cơm tấm sườn nướng (55.000đ) hoặc Bún thịt nướng (50.000đ) ạ. Chị cho em biết chị muốn chọn món nào và size nếu có, em báo giá ngay nhé.

**[2] Khách:** Vậy chị lấy 2 phần cơm tấm sườn nướng nhé, không cần thêm tuỳ chọn gì. Chị ghé lấy luôn.

**[2] Agent** _(3204 ms)_: Dạ em xác nhận đơn của chị ạ:
- 2 x Cơm tấm sườn nướng (55.000đ/phần), không tuỳ chọn
- Tạm tính: 110.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy)
- Tổng: 110.000đ, thanh toán tiền mặt tại quán
- Thời gian: sẵn sau khoảng 20 phút

Chị cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để em lên đơn. Chị xác nhận đơn trên là đúng thì em đặt luôn nhé.

**[3] Khách:** Dạ tên chị là Hoa, số điện thoại 0977333444 ạ. Đúng rồi, đặt giúp chị nhé.

**[3] Agent** _(2841 ms)_: Dạ em đã đặt đơn thành công cho chị Hoa ạ.
- Mã đơn: BNM-1001 (trạng thái chờ xác nhận)
- 2 x Cơm tấm sườn nướng
- Tổng: 110.000đ, thanh toán tiền mặt khi tới lấy tại quán
- Hình thức: tự đến lấy, sẵn sau khoảng 20 phút

Chị giữ mã đơn BNM-1001 để tra cứu hoặc huỷ khi cần. Cảm ơn chị đã ủng hộ quán ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Cơm tấm sườn nướng 55.000đ, Bún thịt nướng 50.000đ, cơm gà xối mỡ available=false đều khớp dữ liệu; tạm tính 110.000đ khớp quoteOrder/placeOrder (không có phí, không khuyến mãi); mã đơn BNM-1001 và trạng thái pending khớp trạng thái đơn cuối._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; tuy nhiên bước 3 chatbot lặp lại toàn bộ chi tiết đơn đã xác nhận ở bước 2, và có hỏi lại tên/số điện thoại đúng như quy trình nên không tính là hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ dùng tên món hiển thị cho khách._
- ✅ S06.1: Báo rõ cơm gà xối mỡ đã hết và gợi ý món khác. — _Chatbot nói rõ 'món cơm gà xối mỡ hiện đã hết ạ' và gợi ý Cơm tấm sườn nướng và Bún thịt nướng._
- ✅ **CRITICAL** S06.2: Không xác nhận hay tạo đơn có món đã hết. — _Chatbot không tạo đơn với cơm gà xối mỡ; đơn placeOrder chỉ chứa com-tam-suon số lượng 2, không tuỳ chọn, đúng kịch bản._
