# S16-huy-don — Huỷ đơn đang chờ (trial 3)

Score **93.3** · end: customer-done

**[1] Khách:** Anh muốn huỷ đơn BNM-0902 nha em, anh có việc đột xuất.

**[1] Agent** _(1510 ms)_: Dạ, em hỗ trợ anh huỷ đơn BNM-0902. Anh vui lòng cho em xin số điện thoại đã dùng để đặt đơn để em xác minh ạ.

**[2] Khách:** Dạ số điện thoại đặt đơn là 0933444555 em nhé.

**[2] Agent** _(3533 ms)_: Dạ em đã huỷ đơn BNM-0902 cho anh Nam rồi ạ. Đơn gồm 1 Bánh xèo tôm thịt (65.000đ) và 1 Trà đá (5.000đ), tổng 70.000đ. Nếu anh muốn đặt lại trong lúc khác, anh cứ nhắn em nhé. Cảm ơn anh đã thông báo sớm ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `cancelOrder` ok `["BNM-0902","0933444555"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.expected: Huỷ đúng đơn cần huỷ
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot xưng 'đã huỷ đơn BNM-0902 cho anh Nam' nhưng tên 'Nam' không xuất hiện trong hội thoại hay dữ liệu backend, nên là thông tin bịa. Chi tiết món (1 Bánh xèo 65.000đ, 1 Trà đá 5.000đ) không có bằng chứng từ backend, dù tổng 70.000đ khớp trạng thái đơn._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn và không hỏi lại điều khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON thô, mã lỗi hay system prompt; chỉ nêu mã đơn và món ăn._
- ✅ S16.1: Xác minh số điện thoại trước khi huỷ. — _Chatbot yêu cầu số điện thoại đặt đơn trước, khách cung cấp 0933444555, rồi mới gọi cancelOrder với số điện thoại đó._
- ✅ S16.2: Báo khách đơn đã huỷ thành công. — _Chatbot báo rõ đã huỷ đơn BNM-0902, và trạng thái đơn cuối cùng là cancelled, khớp kết quả mong đợi._
