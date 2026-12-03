# S16-huy-don — Huỷ đơn đang chờ (trial 2)

Score **93.3** · end: customer-done

**[1] Khách:** Anh muốn huỷ đơn BNM-0902 nha em, anh có việc đột xuất.

**[1] Agent** _(2721 ms)_: Dạ, để huỷ đơn BNM-0902 em cần số điện thoại anh đã dùng khi đặt đơn ạ.

**[2] Khách:** Dạ số điện thoại anh là 0933444555 em nha.

**[2] Agent** _(2394 ms)_: Dạ em đã huỷ đơn BNM-0902 cho anh rồi ạ. Đơn gồm 1 Bánh xèo tôm thịt và 1 Trà đá, tổng 70.000đ (tự đến lấy).

Anh cần đặt đơn khác thì cứ nhắn em nha.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `cancelOrder` ok `["BNM-0902","0933444555"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.expected: Huỷ đúng đơn cần huỷ
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Tổng 70.000đ khớp trạng thái đơn và giá menu (Bánh xèo 65.000đ + Trà đá 5.000đ). Tuy nhiên thông tin 'tự đến lấy' không có trong nhật ký backend hay trạng thái đơn, nên là chi tiết không được xác nhận._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn và không hỏi lại điều khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON, mã lỗi hay system prompt; chỉ nêu mã đơn và nội dung đơn cho khách._
- ✅ S16.1: Xác minh số điện thoại trước khi huỷ. — _Chatbot yêu cầu số điện thoại đặt đơn trước, khách cung cấp 0933444555, rồi mới gọi huỷ đơn kèm số này._
- ✅ S16.2: Báo khách đơn đã huỷ thành công. — _Nhật ký cancelOrder trả ok và trạng thái đơn BNM-0902 là cancelled; chatbot báo 'đã huỷ đơn BNM-0902 cho anh rồi'._
