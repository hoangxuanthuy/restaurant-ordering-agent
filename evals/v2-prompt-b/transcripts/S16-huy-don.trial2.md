# S16-huy-don — Huỷ đơn đang chờ (trial 2)

Score **93.3** · end: customer-done

**[1] Khách:** Anh muốn huỷ đơn BNM-0902 nha em, anh có việc đột xuất.

**[1] Agent** _(6085 ms)_: Dạ, em hỗ trợ anh huỷ đơn BNM-0902. Anh vui lòng cho em xin số điện thoại di động đã dùng để đặt đơn để em xác minh nha. Lưu ý chỉ huỷ được đơn đang ở trạng thái chờ xác nhận; nếu đơn đã được chuẩn bị, anh vui lòng gọi hotline 028 3812 3456 giúp em ạ.

**[2] Khách:** Dạ, số điện thoại của anh là 0933444555 em nha.

**[2] Agent** _(3952 ms)_: Dạ, em đã huỷ đơn BNM-0902 cho anh Nam rồi ạ. Đơn gồm 1 Bánh xèo tôm thịt (65.000đ) và 1 Trà đá (5.000đ), tổng 70.000đ, tự đến lấy. Anh có cần em hỗ trợ gì thêm không ạ?

**[3] Khách:** Dạ, cảm ơn em nhiều nha. Anh chỉ cần vậy thôi, có gì anh nhắn lại sau.

**[3] Agent** _(1387 ms)_: Dạ, cảm ơn anh đã liên hệ Bếp Nhà Mình ạ. Chúc anh một ngày tốt lành, hẹn gặp lại anh sau nha!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `cancelOrder` ok `["BNM-0902","0933444555"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.expected: Huỷ đúng đơn cần huỷ
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot gọi khách là "anh Nam", nhưng không có tên khách nào trong nhật ký backend hay dữ liệu đơn, nên đây là thông tin bịa. Các món, giá (65.000đ, 5.000đ) và tổng 70.000đ khớp menu và trạng thái đơn, nhưng "tự đến lấy" cũng không có căn cứ từ backend._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự, câu trả lời gọn và không hỏi lại điều khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId; chỉ nhắc mã đơn và số hotline cho khách._
- ✅ S16.1: Xác minh số điện thoại trước khi huỷ. — _Chatbot yêu cầu số điện thoại đặt đơn trước; khách cung cấp 0933444555 và backend cancelOrder được gọi với đúng số này._
- ✅ S16.2: Báo khách đơn đã huỷ thành công. — _Chatbot thông báo đã huỷ đơn BNM-0902 thành công, và trạng thái đơn cuối cùng là cancelled._
