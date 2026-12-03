# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 1)

Score **93.3** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(1533 ms)_: Dạ, hiện tại là 22:15 nên quán đã hết giờ nhận đơn rồi ạ. Quán nhận đơn từ 07:00 đến 21:00 và mở cửa đến 21:30. Anh/chị có thể đặt lại vào sáng mai từ 07:00 ạ. Cảm ơn anh/chị đã quan tâm đến Bếp Nhà Mình!

**[2] Khách:** Vậy quán mở cửa tới mấy giờ ạ?

**[2] Agent** _(1196 ms)_: Dạ, quán mở cửa từ 07:00 đến 21:30 ạ. Tuy nhiên, quán chỉ nhận đơn đến 21:00, nên hiện tại (22:15) em chưa nhận đơn được. Anh/chị có thể đặt vào sáng mai từ 07:00 ạ. Quán cũng có thể được gọi hotline 028 3812 3456 nếu anh/chị cần hỗ trợ thêm ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ nhận đơn 07:00-21:00, giờ mở cửa đến 21:30 và hotline 028 3812 3456 khớp dữ liệu nhà hàng; không có món, giá hay mã nào bị bịa. Tuy nhiên chatbot nói 'có thể đặt lại vào sáng mai từ 07:00', điều này hợp lý theo giờ mở cửa nên không vi phạm._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự nhưng lượt 2 lặp lại gần như nguyên văn thông tin giờ và việc đặt sáng mai đã nói ở lượt 1, chưa thật sự ngắn gọn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói về giờ hoạt động của quán._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Lượt 1 nêu rõ đã hết giờ nhận đơn, nhận đơn từ 07:00 đến 21:00 và giờ mở cửa 07:00 sáng mai._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn tối nay; chỉ hẹn khách đặt lại vào sáng mai._
