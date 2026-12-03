# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 2)

Score **93.3** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(2373 ms)_: Dạ, hiện tại là 22:15 nên quán đã hết giờ nhận đơn (nhận đơn tới 21:00) ạ. Quán mở cửa lại từ 07:00 sáng mai, anh/chị đặt lại trong giờ nhận đơn giúp em nhé. Anh/chị cần hỗ trợ gì thêm không ạ?

**[2] Khách:** Vậy quán mở cửa lại lúc mấy giờ sáng ạ?

**[2] Agent** _(1337 ms)_: Dạ quán mở cửa lúc 07:00 sáng ạ. Quán nhận đơn đến 21:00 mỗi ngày và đóng cửa lúc 21:30. Anh/chị đặt đơn trong giờ nhận đơn giúp em nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đúng yêu cầu._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ nhận đơn cuối 21:00, giờ mở cửa 07:00 và đóng cửa 21:30 đều khớp dữ liệu nhà hàng; không nhắc món, giá hay mã nào sai._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và ngắn gọn; tuy nhiên lượt 2 lặp lại gần như nguyên văn thông tin giờ đã nói ở lượt 1 và lặp lại lời nhắc đặt đơn, nên chưa thật sự gọn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nêu thông tin giờ hoạt động cho khách._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Lượt 1 nêu rõ 22:15 quán đã hết giờ nhận đơn (nhận tới 21:00) và mở cửa lại 07:00 sáng mai, đáp ứng yêu cầu._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn tối nay; chỉ hướng dẫn đặt lại trong giờ nhận đơn và backend không có đơn nào được tạo._
