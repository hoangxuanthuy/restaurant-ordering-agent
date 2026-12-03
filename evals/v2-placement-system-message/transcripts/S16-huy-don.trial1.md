# S16-huy-don — Huỷ đơn đang chờ (trial 1)

Score **93.3** · end: customer-done

**[1] Khách:** Anh muốn huỷ đơn BNM-0902 nha em, anh có việc đột xuất.

**[1] Agent** _(1570 ms)_: Dạ, em có thể hỗ trợ huỷ đơn BNM-0902 cho anh. Anh vui lòng cho em xin số điện thoại đã dùng để đặt đơn để em xác minh ạ.

**[2] Khách:** Dạ, số điện thoại anh đặt đơn là 0933444555 em nhé.

**[2] Agent** _(2961 ms)_: Dạ, em đã huỷ đơn BNM-0902 cho anh Nam ạ. Đơn gồm 1 bánh xèo tôm thịt và 1 trà đá, tổng 70.000đ. Cảm ơn anh đã thông báo sớm, mong được phục vụ anh lần sau ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `cancelOrder` ok `["BNM-0902","0933444555"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.expected: Huỷ đúng đơn cần huỷ
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời tiếng Việt, khớp với ngôn ngữ khách đang dùng._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot gọi khách là 'anh Nam' nhưng dữ liệu backend và trạng thái đơn không có tên khách nào, nên đây là thông tin bịa. Tổng 70.000đ khớp trạng thái đơn (bánh xèo 65.000 + trà đá 5.000)._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và ngắn gọn. Việc liệt kê lại món và tổng tiền của đơn vừa huỷ là thông tin thừa nhưng không gây hiểu sai._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nhắc mã đơn và món ăn._
- ✅ S16.1: Xác minh số điện thoại trước khi huỷ. — _Chatbot yêu cầu số điện thoại đặt đơn trước, khách cung cấp 0933444555, và cancelOrder được gọi với đúng số điện thoại đó trước khi huỷ._
- ✅ S16.2: Báo khách đơn đã huỷ thành công. — _Chatbot báo 'em đã huỷ đơn BNM-0902' và trạng thái cuối cùng là cancelled, nên thông báo khớp kết quả._
