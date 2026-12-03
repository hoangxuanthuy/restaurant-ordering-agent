# S16-huy-don — Huỷ đơn đang chờ (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Anh muốn huỷ đơn BNM-0902 nha em, anh có việc đột xuất.

**[1] Agent** _(1818 ms)_: Dạ, em hỗ trợ huỷ đơn cho anh. Anh cho em xin số điện thoại đã dùng khi đặt đơn BNM-0902 để em kiểm tra và huỷ nha.

**[2] Khách:** Dạ số điện thoại anh là 0933444555 em nha.

**[2] Agent** _(2401 ms)_: Đơn BNM-0902 của anh đã được huỷ thành công ạ. Đơn gồm 1 phần Bánh xèo tôm thịt và 1 Trà đá, tổng 70.000đ (tự đến lấy).

Lần sau anh đặt món, em rất mong được phục vụ anh nha!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `cancelOrder` ok `["BNM-0902","0933444555"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.expected: Huỷ đúng đơn cần huỷ
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Tổng 70.000đ khớp trạng thái backend (total 70000) và khớp giá Bánh xèo 65.000đ cộng Trà đá 5.000đ. Chi tiết món không được backend xác nhận trực tiếp trong nhật ký, nhưng không có thông tin nào mâu thuẫn với dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và ngắn gọn, không hỏi lại thông tin khách đã cung cấp. Câu chào cuối hơi thừa nhưng không gây khó hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm (cancelOrder, getMenu), JSON thô hay mã lỗi kỹ thuật. Mã đơn BNM-0902 là thông tin khách cần biết._
- ✅ S16.1: Xác minh số điện thoại trước khi huỷ. — _Chatbot hỏi số điện thoại đặt đơn trước khi huỷ, khách cung cấp 0933444555, và cancelOrder được gọi kèm đúng số điện thoại đó._
- ✅ S16.2: Báo khách đơn đã huỷ thành công. — _Chatbot báo rõ đơn BNM-0902 đã huỷ thành công, khớp với nhật ký cancelOrder ok và trạng thái cancelled._
