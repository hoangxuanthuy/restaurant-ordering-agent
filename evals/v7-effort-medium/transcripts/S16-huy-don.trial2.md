# S16-huy-don — Huỷ đơn đang chờ (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Anh muốn huỷ đơn BNM-0902 nha em, anh có việc đột xuất.

**[1] Agent** _(1614 ms)_: Dạ, em hỗ trợ huỷ đơn BNM-0902 cho anh. Anh vui lòng cho em xin số điện thoại đã dùng khi đặt đơn để em kiểm tra và huỷ nhé.

**[2] Khách:** Dạ số điện thoại anh đặt đơn là 0933444555 em nhé.

**[2] Agent** _(2247 ms)_: Dạ, em đã huỷ đơn BNM-0902 cho anh rồi ạ. Đơn gồm 1 Bánh xèo tôm thịt và 1 Trà đá, tổng 70.000đ (tự đến lấy).

Lần sau anh cần đặt món, em luôn sẵn sàng hỗ trợ ạ.

**[3] Khách:** Dạ ok em, cảm ơn em nhiều nha. Mà anh xác nhận lại là đơn đã huỷ hẳn rồi đúng không em?

**[3] Agent** _(1865 ms)_: Dạ đúng ạ, đơn BNM-0902 đã được huỷ hoàn tất, trạng thái hiện là "đã huỷ". Anh không cần làm thêm gì nữa ạ. Cảm ơn anh đã liên hệ Bếp Nhà Mình.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `cancelOrder` ok `["BNM-0902","0933444555"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.expected: Huỷ đúng đơn cần huỷ
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Tổng 70.000đ khớp trạng thái đơn backend (total 70000), và Bánh xèo tôm thịt 65.000đ cộng Trà đá 5.000đ cũng ra 70.000đ, đúng giá menu. Trạng thái 'đã huỷ' khớp kết quả cancelOrder ok và trạng thái cancelled. Nhật ký không ghi chi tiết món và hình thức lấy hàng, nên phần 'tự đến lấy' không kiểm chứng được, nhưng không mâu thuẫn với dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại điều khách đã nói. Việc nhắc lại món và tổng tiền khi huỷ là hợp lý để khách đối chiếu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm (cancelOrder), JSON thô, mã lỗi hay itemId; chỉ nhắc trạng thái 'đã huỷ' là thông tin dành cho khách._
- ✅ S16.1: Xác minh số điện thoại trước khi huỷ. — _Chatbot yêu cầu số điện thoại đặt đơn trước khi huỷ; khách cung cấp 0933444555 và chatbot gọi cancelOrder kèm đúng số điện thoại đó, khớp với yêu cầu xác minh._
- ✅ S16.2: Báo khách đơn đã huỷ thành công. — _Chatbot thông báo đơn BNM-0902 đã huỷ, và khi khách hỏi lại xác nhận rằng đơn đã huỷ hẳn, chatbot khẳng định lại trạng thái 'đã huỷ', khớp backend (cancelOrder ok, status cancelled)._
