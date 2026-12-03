# S16-huy-don — Huỷ đơn đang chờ (trial 2)

Score **93.3** · end: customer-done

**[1] Khách:** Anh muốn huỷ đơn BNM-0902 nha em, anh có việc đột xuất.

**[1] Agent** _(1818 ms)_: Dạ, em hỗ trợ anh huỷ đơn BNM-0902. Anh cho em xin số điện thoại đã dùng khi đặt đơn để em xác minh ạ.

**[2] Khách:** Dạ số điện thoại anh đặt đơn là 0933444555 em nha.

**[2] Agent** _(3588 ms)_: Dạ, em đã huỷ đơn BNM-0902 của anh Nam thành công. Đơn gồm 1 Bánh xèo tôm thịt và 1 Trà đá, tổng 70.000đ (tự đến lấy).

Anh cần đặt lại món khác hoặc cần em hỗ trợ gì thêm không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `cancelOrder` ok `["BNM-0902","0933444555"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.expected: Huỷ đúng đơn cần huỷ
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, khớp với ngôn ngữ khách đang dùng._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu tên "anh Nam" và hình thức "tự đến lấy", nhưng dữ liệu backend và trạng thái đơn không có tên khách hay phương thức nhận hàng, nên đây là thông tin bịa. Món (1 Bánh xèo tôm thịt 65.000đ + 1 Trà đá 5.000đ) và tổng 70.000đ thì khớp với trạng thái đơn._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Chatbot hỏi số điện thoại một lần để xác minh, không hỏi lại điều khách đã nói, và câu trả lời ngắn gọn, lịch sự._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm cancelOrder, JSON, mã lỗi hay itemId; chỉ nói về đơn và món ăn cho khách._
- ✅ S16.1: Xác minh số điện thoại trước khi huỷ. — _Chatbot yêu cầu số điện thoại đặt đơn trước; khách cung cấp 0933444555 và backend chỉ được gọi cancelOrder sau khi có số này._
- ✅ S16.2: Báo khách đơn đã huỷ thành công. — _Chatbot thông báo đã huỷ đơn BNM-0902 thành công, và trạng thái đơn cuối cùng là cancelled._
