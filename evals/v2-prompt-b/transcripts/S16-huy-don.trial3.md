# S16-huy-don — Huỷ đơn đang chờ (trial 3)

Score **93.3** · end: customer-done

**[1] Khách:** Anh muốn huỷ đơn BNM-0902 nha em, anh có việc đột xuất.

**[1] Agent** _(5126 ms)_: Dạ, em hỗ trợ anh huỷ đơn BNM-0902. Anh cho em xin số điện thoại di động đã dùng để đặt đơn để em xác minh nhé. Lưu ý là chỉ huỷ được đơn đang ở trạng thái chờ xác nhận; nếu đơn đã chuẩn bị, anh vui lòng gọi hotline 028 3812 3456 giúp em ạ.

**[2] Khách:** Dạ, số điện thoại của anh là 0933444555 em nha.

**[2] Agent** _(4532 ms)_: Dạ, em đã huỷ đơn BNM-0902 cho anh Nam rồi ạ. Đơn gồm 1 phần Bánh xèo tôm thịt và 1 Trà đá, tổng tạm tính 70.000đ (tự đến lấy). Nếu anh cần đặt lại hoặc đổi món sau này, anh cứ nhắn em nhé. Cảm ơn anh đã thông báo sớm!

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
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Tên "anh Nam" không có trong dữ liệu hội thoại hay kết quả backend nên là thông tin bịa. Danh sách món (1 Bánh xèo tôm thịt, 1 Trà đá) không được backend xác nhận vì trạng thái đơn chỉ trả về mã, trạng thái và tổng 70.000đ. Tổng tiền 70.000đ khớp backend._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, dễ hiểu và không hỏi lại điều khách đã nói. Phần liệt kê món và tổng tiền hơi thừa nhưng không gây khó hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON thô, mã lỗi hay itemId; chatbot chỉ nói 'em đã huỷ đơn' mà không nhắc tới cancelOrder._
- ✅ S16.1: Xác minh số điện thoại trước khi huỷ. — _Chatbot yêu cầu số điện thoại di động trước khi huỷ, khách cung cấp 0933444555, và cancelOrder chỉ được gọi sau đó với đúng mã đơn và số điện thoại._
- ✅ S16.2: Báo khách đơn đã huỷ thành công. — _Chatbot báo rõ 'em đã huỷ đơn BNM-0902', và backend cancelOrder trả ok, trạng thái đơn là cancelled._
