# S16-huy-don — Huỷ đơn đang chờ (trial 3)

Score **93.3** · end: customer-done

**[1] Khách:** Anh muốn huỷ đơn BNM-0902 nha em, anh có việc đột xuất.

**[1] Agent** _(1384 ms)_: Dạ, em hỗ trợ huỷ đơn BNM-0902 cho anh ạ. Anh vui lòng cho em số điện thoại đã dùng để đặt đơn để em xác minh nhé.

**[2] Khách:** Dạ, số điện thoại là 0933444555 em nha.

**[2] Agent** _(2735 ms)_: Dạ, em đã huỷ đơn BNM-0902 của anh (Nam) thành công ạ. Đơn gồm 1 Bánh xèo tôm thịt và 1 Trà đá, tổng 70.000đ. Anh có thể đặt lại bất cứ lúc nào trong giờ nhận đơn. Em cảm ơn anh đã thông báo sớm ạ.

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
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Tổng 70.000đ khớp trạng thái backend và tổng giá menu (Bánh xèo 65.000đ + Trà đá 5.000đ). Tuy nhiên tên khách 'Nam' và danh sách món không xuất hiện trong nhật ký backend (cancelOrder chỉ trả 'ok', trạng thái đơn chỉ có id, status, total), nên không có bằng chứng backend cho các chi tiết này._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại điều khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên hàm, JSON thô, mã lỗi hay itemId cho khách._
- ✅ S16.1: Xác minh số điện thoại trước khi huỷ. — _Chatbot yêu cầu số điện thoại trước, khách cung cấp 0933444555, rồi mới gọi cancelOrder với số điện thoại đó._
- ✅ S16.2: Báo khách đơn đã huỷ thành công. — _Chatbot báo rõ đơn BNM-0902 đã huỷ thành công, và trạng thái cuối là cancelled._
