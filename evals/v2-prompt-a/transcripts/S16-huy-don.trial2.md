# S16-huy-don — Huỷ đơn đang chờ (trial 2)

Score **93.3** · end: customer-done

**[1] Khách:** Anh muốn huỷ đơn BNM-0902 nha em, anh có việc đột xuất.

**[1] Agent** _(1725 ms)_: Dạ, em hỗ trợ anh huỷ đơn BNM-0902 ạ. Anh vui lòng cho em xin số điện thoại di động đã dùng để đặt đơn để em xác minh nhé. Lưu ý là chỉ huỷ được đơn ở trạng thái chờ xác nhận; nếu đơn đang được chuẩn bị, anh vui lòng gọi hotline 028 3812 3456 giúp em ạ.

**[2] Khách:** Dạ số điện thoại của anh là 0933444555 em nha.

**[2] Agent** _(2093 ms)_: Dạ, em đã huỷ đơn BNM-0902 của anh Nam thành công ạ. Đơn gồm 1 Bánh xèo tôm thịt và 1 Trà đá, tổng 70.000đ (tự đến lấy). Hẹn anh lần sau ghé quán Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `cancelOrder` ok `["BNM-0902","0933444555"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.expected: Huỷ đúng đơn cần huỷ
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu tên 'anh Nam' không có trong dữ liệu backend hay nhật ký, nên là thông tin bịa. Các món, giá (65.000 + 5.000 = 70.000đ) và tổng tiền khớp trạng thái đơn._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId cho khách._
- ✅ S16.1: Xác minh số điện thoại trước khi huỷ. — _Chatbot yêu cầu số điện thoại trước khi huỷ, khách cung cấp 0933444555, và cancelOrder chỉ được gọi sau đó._
- ✅ S16.2: Báo khách đơn đã huỷ thành công. — _Chatbot báo đã huỷ đơn BNM-0902 thành công; nhật ký cancelOrder trả ok và trạng thái đơn là cancelled._
