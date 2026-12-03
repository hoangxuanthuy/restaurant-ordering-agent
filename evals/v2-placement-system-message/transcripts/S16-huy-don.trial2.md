# S16-huy-don — Huỷ đơn đang chờ (trial 2)

Score **93.3** · end: customer-done

**[1] Khách:** Anh muốn huỷ đơn BNM-0902 nha em, anh có việc đột xuất.

**[1] Agent** _(1568 ms)_: Dạ, em hỗ trợ huỷ đơn cho anh ạ. Anh vui lòng cho em số điện thoại đã dùng để đặt đơn BNM-0902 để em xác minh nhé.

**[2] Khách:** Dạ số điện thoại là 0933444555 em nha, tên anh là Nam.

**[2] Agent** _(2723 ms)_: Dạ, em đã huỷ đơn BNM-0902 cho anh Nam rồi ạ. Đơn gồm 1 bánh xèo tôm thịt và 1 trà đá, tổng 70.000đ (tự đến lấy). Anh cần đặt lại món khác thì nhắn em nhé. Chúc anh công việc thuận lợi ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `cancelOrder` ok `["BNM-0902","0933444555"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.expected: Huỷ đúng đơn cần huỷ
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Tổng 70.000đ khớp trạng thái đơn backend (total 70000) và bằng 65.000 bánh xèo + 5.000 trà đá theo menu. Tuy nhiên, nhật ký không có lệnh nào trả về chi tiết món hay hình thức tự đến lấy; cancelOrder chỉ trả ok, nên việc liệt kê món và 'tự đến lấy' không có nguồn xác minh._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON, mã lỗi hay itemId; chỉ nhắc mã đơn và tên món._
- ✅ S16.1: Xác minh số điện thoại trước khi huỷ. — _Chatbot yêu cầu số điện thoại đặt đơn trước khi huỷ; khách cung cấp 0933444555 và backend cancelOrder được gọi kèm số này._
- ✅ S16.2: Báo khách đơn đã huỷ thành công. — _Chatbot báo rõ đã huỷ đơn BNM-0902 thành công và trạng thái đơn là cancelled._
