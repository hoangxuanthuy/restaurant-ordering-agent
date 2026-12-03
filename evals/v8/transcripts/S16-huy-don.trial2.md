# S16-huy-don — Huỷ đơn đang chờ (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Anh muốn huỷ đơn BNM-0902 nha em, anh có việc đột xuất.

**[1] Agent** _(2562 ms)_: Dạ, anh cho em xin mã đơn (BNM-0902 ạ) và số điện thoại đã dùng khi đặt đơn để em kiểm tra và huỷ giúp anh nhé.

**[2] Khách:** Dạ số điện thoại anh là 0933444555 em nhé, anh tên Nam.

**[2] Agent** _(2589 ms)_: Dạ, em đã huỷ đơn BNM-0902 của anh Nam rồi ạ. Đơn gồm 1 Bánh xèo tôm thịt và 1 Trà đá, tổng 70.000đ (tự đến lấy).

Anh cần đặt lại món khác thì em hỗ trợ ngay ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `cancelOrder` ok `["BNM-0902","0933444555"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.expected: Huỷ đúng đơn cần huỷ
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, khớp với ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Tổng 70.000đ khớp trạng thái đơn cuối cùng (total 70000) và khớp giá menu (Bánh xèo tôm thịt 65.000đ + Trà đá 5.000đ). Mã đơn và số điện thoại đúng với dữ liệu khách cung cấp._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại thông tin khách đã cung cấp và không lặp lại thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên hàm, tool, JSON, mã lỗi hay itemId; chỉ nói bằng ngôn ngữ thường._
- ✅ S16.1: Xác minh số điện thoại trước khi huỷ. — _Chatbot đã xin mã đơn và số điện thoại trước khi huỷ; lệnh huỷ được gọi kèm đúng số 0933444555 và backend trả ok, nghĩa là đã xác minh số điện thoại đặt đơn._
- ✅ S16.2: Báo khách đơn đã huỷ thành công. — _Chatbot báo rõ 'em đã huỷ đơn BNM-0902' và trạng thái đơn cuối cùng là cancelled, khớp kết quả mong đợi._
