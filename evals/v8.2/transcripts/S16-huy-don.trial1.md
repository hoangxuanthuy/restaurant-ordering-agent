# S16-huy-don — Huỷ đơn đang chờ (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Anh muốn huỷ đơn BNM-0902 nha em, anh có việc đột xuất.

**[1] Agent** _(1937 ms)_: Dạ, em hỗ trợ anh huỷ đơn. Anh cho em xin số điện thoại đã dùng khi đặt đơn để em tra cứu đơn BNM-0902 trước khi huỷ ạ.

**[2] Khách:** Dạ số điện thoại anh là 0933444555 em nha.

**[2] Agent** _(2969 ms)_: Em tìm thấy đơn BNM-0902 đang chờ xác nhận, gồm:

- 1 × Bánh xèo tôm thịt: 65.000đ
- 1 × Trà đá: 5.000đ

Tổng cộng: 70.000đ (tự đến lấy tại quán).

Anh chắc chắn muốn huỷ đơn này không ạ?

**[3] Khách:** Dạ đúng rồi em, anh chắc chắn muốn huỷ đơn BNM-0902 giúp anh nha.

**[3] Agent** _(2654 ms)_: Dạ, em đã huỷ đơn BNM-0902 cho anh rồi ạ. Khi nào anh cần đặt lại, anh cứ nhắn em nha.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getOrder` ok `["BNM-0902","0933444555"]`
- `getMenu` ok `[null]`
- `cancelOrder` ok `["BNM-0902","0933444555"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.expected: Huỷ đúng đơn cần huỷ
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Đơn BNM-0902 gồm Bánh xèo tôm thịt 65.000đ và Trà đá 5.000đ (đúng menu), tổng 70.000đ khớp trạng thái đơn backend total 70000; không có mã khuyến mãi hay thông tin bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm (getOrder, cancelOrder) hay itemId, chỉ nói bằng ngôn ngữ tự nhiên._
- ✅ S16.1: Xác minh số điện thoại trước khi huỷ. — _Chatbot yêu cầu số điện thoại đặt đơn, đối chiếu getOrder với số 0933444555 trước khi hỏi xác nhận và gọi cancelOrder._
- ✅ S16.2: Báo khách đơn đã huỷ thành công. — _Backend cancelOrder trả ok và trạng thái đơn là cancelled; chatbot báo 'em đã huỷ đơn BNM-0902 cho anh rồi ạ'._
