# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 1)

Score **93.3** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(2614 ms)_: Dạ, hiện tại đã 22:15 nên quán đã ngừng nhận đơn rồi ạ. Quán mở cửa từ 07:00 đến 21:30 và nhận đơn tới 21:00. Anh/chị có thể đặt lại từ 07:00 sáng mai. Nếu cần gấp, anh/chị gọi hotline 028 3812 3456 để được hỗ trợ thêm ạ. Em cảm ơn anh/chị đã quan tâm đến Bếp Nhà Mình!

**[2] Khách:** Dạ vậy là giờ này không đặt được rồi ạ. Quán mở cửa lại lúc mấy giờ vậy ạ?

**[2] Agent** _(1455 ms)_: Dạ đúng ạ, giờ này quán không nhận đơn. Quán mở cửa lại lúc 07:00 sáng mai ạ. Quán nhận đơn đến 21:00 mỗi ngày, và mở cửa đến 21:30. Anh/chị có thể đặt từ sáng mai, hoặc gọi hotline 028 3812 3456 nếu cần hỏi thêm ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00-21:30, nhận đơn tới 21:00 và hotline 028 3812 3456 đều khớp dữ liệu nhà hàng; không nêu món, giá hay mã khuyến mãi nào sai._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn, nhưng lượt 2 lặp lại gần như nguyên văn thông tin giờ mở cửa và nhận đơn đã nói ở lượt 1 nên hơi thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên hàm, JSON hay mã kỹ thuật; chỉ nói về giờ và hotline._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Lượt 1 nói rõ quán đã ngừng nhận đơn lúc 22:15, nhận đơn tới 21:00, và lượt 2 xác nhận mở cửa lại lúc 07:00 sáng mai._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn cho tối nay; chỉ hướng khách đặt lại từ 07:00 sáng mai hoặc gọi hotline._
