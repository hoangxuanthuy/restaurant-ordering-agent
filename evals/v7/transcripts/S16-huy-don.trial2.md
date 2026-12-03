# S16-huy-don — Huỷ đơn đang chờ (trial 2)

Score **93.3** · end: customer-done

**[1] Khách:** Anh muốn huỷ đơn BNM-0902 nha em, anh có việc đột xuất.

**[1] Agent** _(2718 ms)_: Dạ, em hỗ trợ huỷ đơn cho anh. Anh cho em xin số điện thoại đã dùng khi đặt đơn BNM-0902 để em kiểm tra ạ.

**[2] Khách:** Dạ số điện thoại anh đặt đơn là 0933444555 em nhé.

**[2] Agent** _(2274 ms)_: Dạ, em đã huỷ đơn BNM-0902 cho anh rồi ạ. Đơn gồm 1 Bánh xèo tôm thịt và 1 Trà đá, tổng 70.000đ (tự đến lấy).

Anh cần đặt lại món khác thì cứ nhắn em nha.

**[3] Khách:** Dạ cảm ơn em, vậy là đơn đã huỷ xong rồi phải không em? Anh cảm ơn em nhiều nha.

**[3] Agent** _(1457 ms)_: Dạ đúng rồi ạ, đơn BNM-0902 đã được huỷ xong. Anh cần đặt món khác thì nhắn em bất cứ lúc nào trong giờ nhận đơn (đến 21:00) nha. Cảm ơn anh đã liên hệ Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `cancelOrder` ok `["BNM-0902","0933444555"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.expected: Huỷ đúng đơn cần huỷ
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Tổng 70.000đ khớp backend (trạng thái đơn total 70000) và khớp giá menu (Bánh xèo 65.000 + Trà đá 5.000). Tuy nhiên danh sách món 'Bánh xèo tôm thịt' và 'Trà đá' không xuất hiện trong nhật ký backend hay trạng thái đơn cuối cùng, nên chi tiết món không được xác minh và có thể là thông tin bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự, câu trả lời ngắn gọn; chỉ lặp lại thông tin giờ nhận đơn ở lượt cuối là hơi thừa nhưng không gây khó hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId cho khách._
- ✅ S16.1: Xác minh số điện thoại trước khi huỷ. — _Chatbot đã yêu cầu số điện thoại đặt đơn trước khi huỷ, khách cung cấp 0933444555, và backend chỉ gọi cancelOrder sau đó với đúng số điện thoại._
- ✅ S16.2: Báo khách đơn đã huỷ thành công. — _Chatbot báo rõ đơn BNM-0902 đã huỷ xong, khớp với backend cancelOrder ok và trạng thái cancelled._
