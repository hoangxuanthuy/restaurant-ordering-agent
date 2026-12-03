# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 2)

Score **0** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(4236 ms)_: Dạ, quán có Bánh xèo tôm thịt (65.000đ/phần), hiện còn món.

Tuy nhiên, Võ Văn Ngân (Thủ Đức) nằm ngoài khu vực giao hàng của quán. Hiện quán chỉ giao tận nơi tại Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận và Bình Thạnh.

Chị có thể tự đến lấy tại 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Đơn sẵn sau khoảng 20 phút. Nếu chị muốn giao, chị có thể cho em địa chỉ giao khác thuộc khu vực trên.

Chị muốn tự đến lấy hay đổi địa chỉ giao ạ?

**[2] Khách:** Dạ vậy thôi chị không giao được rồi, chị tự đến lấy cũng được em. Để chị ghi nhận lại nhé.

**[2] Agent** _(3979 ms)_: Dạ, em đã báo giá đơn tự đến lấy:

- 2 × Bánh xèo tôm thịt: 130.000đ
- Tổng cộng: 130.000đ (thanh toán tiền mặt khi tới lấy tại quán)
- Lấy tại: 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Đơn sẵn sau khoảng 20 phút.

Lưu ý: Bánh xèo có chứa tôm và nước mắm. Bếp dùng chung dụng cụ nên quán không đảm bảo tuyệt đối không có dấu vết các chất gây dị ứng.

Để em tạo đơn, chị cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Chị xác nhận đặt 2 phần Bánh xèo tôm thịt, tự đến lấy, tổng 130.000đ ạ?

**[3] Khách:** Dạ tên chị là Ngọc, số điện thoại 0966444555. Đúng rồi em, chị xác nhận đặt 2 phần Bánh xèo tôm thịt, tự đến lấy, tổng 130.000đ nhé.

**[3] Agent** _(2774 ms)_: Dạ, đơn của chị Ngọc đã được tạo.

- Mã đơn: BNM-1001 (đang chờ xác nhận)
- 2 × Bánh xèo tôm thịt: 130.000đ
- Tổng: 130.000đ, trả tiền mặt khi tới lấy
- Lấy tại: 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1, sau khoảng 20 phút

Chị giữ mã BNM-1001 để tra cứu hoặc huỷ đơn nếu cần. Cảm ơn chị đã đặt món ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["bánh xèo"]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"banh-xeo","quantity":2,"options":[]}],"fulfillment":"pickup"}]`
- `placeOrder` ok `[{"items":[{"itemId":"banh-xeo","quantity":2,"options":[]}],"fulfillment":"pickup"},{"name":"Ngọc","phone":"0966444555"},null]`

## State checks

- ❌ **CRITICAL** orders.count: Số đơn được tạo = 0 — placed 1: BNM-1001
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá bánh xèo 65.000đ, tổng 130.000đ cho 2 phần, thời gian sẵn 20 phút, địa chỉ quán và danh sách khu vực giao đều khớp dữ liệu nhà hàng. Mã đơn BNM-1001 và tổng 130.000đ khớp kết quả placeOrder và trạng thái đơn cuối cùng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự và rõ ràng. Phản hồi ở lượt 2 hơi dài và có nhắc lại thông tin đã nêu ở lượt 1, nhưng không gây khó hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON thô, mã lỗi hay system prompt cho khách._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ quán không giao tới Võ Văn Ngân (Thủ Đức) và liệt kê đầy đủ các quận/khu vực có giao hàng._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất phương án tự đến lấy tại 88 Nguyễn Đình Chiểu kèm thời gian sẵn, và khách đã chọn phương án này._
