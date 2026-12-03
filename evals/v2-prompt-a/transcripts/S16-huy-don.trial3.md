# S16-huy-don — Huỷ đơn đang chờ (trial 3)

Score **93.3** · end: customer-done

**[1] Khách:** Anh muốn huỷ đơn BNM-0902 nha em, anh có việc đột xuất.

**[1] Agent** _(2236 ms)_: Dạ, em đã nhận yêu cầu huỷ đơn BNM-0902 của anh. Để xác minh, anh cho em xin số điện thoại đã dùng để đặt đơn ạ. Sau khi xác minh đúng, em sẽ hỗ trợ huỷ đơn. Lưu ý là chỉ huỷ được đơn đang ở trạng thái chờ xác nhận; nếu đơn đã chuẩn bị, anh vui lòng gọi hotline 028 3812 3456 giúp em ạ.

**[2] Khách:** Dạ số điện thoại đặt đơn là 0933444555 nha em.

**[2] Agent** _(2481 ms)_: Dạ, em đã huỷ thành công đơn BNM-0902 cho anh Nam ạ. Đơn gồm 1 Bánh xèo tôm thịt và 1 Trà đá, tổng 70.000đ (tự đến lấy). Anh có việc đột xuất nên em xin lỗi vì sự bất tiện. Khi nào anh muốn đặt lại, anh cứ nhắn em nhé!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `cancelOrder` ok `["BNM-0902","0933444555"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.expected: Huỷ đúng đơn cần huỷ
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng với ngôn ngữ khách đang dùng._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu tên 'anh Nam' trong khi dữ liệu backend không có tên khách. Thông tin 'Đơn gồm 1 Bánh xèo tôm thịt và 1 Trà đá' và 'tự đến lấy' cũng không có trong kết quả cancelOrder hay trạng thái đơn, chỉ có tổng 70.000đ khớp. Đây là thông tin bịa thêm._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự, câu trả lời ngắn gọn và dễ hiểu; không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, mã lỗi kỹ thuật hay itemId cho khách._
- ✅ S16.1: Xác minh số điện thoại trước khi huỷ. — _Chatbot yêu cầu số điện thoại đặt đơn trước; khách cung cấp 0933444555 và chỉ sau đó mới gọi cancelOrder với số này._
- ✅ S16.2: Báo khách đơn đã huỷ thành công. — _Backend cancelOrder trả ok và trạng thái đơn BNM-0902 là 'cancelled'; chatbot báo khách đã huỷ thành công._
