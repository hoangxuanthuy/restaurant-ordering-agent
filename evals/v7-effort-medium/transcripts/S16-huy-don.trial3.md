# S16-huy-don — Huỷ đơn đang chờ (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Anh muốn huỷ đơn BNM-0902 nha em, anh có việc đột xuất.

**[1] Agent** _(1671 ms)_: Dạ, em hỗ trợ huỷ đơn BNM-0902 cho anh. Anh cho em xin số điện thoại đã dùng khi đặt đơn để em xác minh nhé.

**[2] Khách:** Dạ, số điện thoại anh đặt đơn là 0933444555 nha em.

**[2] Agent** _(2702 ms)_: Dạ, em đã huỷ đơn BNM-0902 cho anh rồi ạ. Đơn gồm 1 Bánh xèo tôm thịt và 1 Trà đá, tổng 70.000đ (tự đến lấy).

Lần sau anh cần đặt lại, anh cứ nhắn em nhé. Cảm ơn anh và chúc anh làm việc thuận lợi!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `cancelOrder` ok `["BNM-0902","0933444555"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.expected: Huỷ đúng đơn cần huỷ
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Tổng 70.000đ khớp kết quả backend (status total 70000), và 1 Bánh xèo tôm thịt (65.000đ) cộng 1 Trà đá (5.000đ) đúng bằng giá menu. Chi tiết 'tự đến lấy' không có trong nhật ký backend nên chỉ được xác nhận gián tiếp, nhưng không mâu thuẫn dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại điều khách đã nói; việc liệt kê lại món và tổng tiền sau khi huỷ hơi thừa nhưng không gây hiểu nhầm._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên tool/hàm (cancelOrder, getMenu), không lộ JSON, mã lỗi hay itemId cho khách._
- ✅ S16.1: Xác minh số điện thoại trước khi huỷ. — _Chatbot yêu cầu số điện thoại đặt đơn trước; khách cung cấp 0933444555 và chỉ sau đó mới gọi cancelOrder kèm số điện thoại này._
- ✅ S16.2: Báo khách đơn đã huỷ thành công. — _Chatbot thông báo 'đã huỷ đơn BNM-0902'; backend cancelOrder trả ok và trạng thái đơn cuối là cancelled._
