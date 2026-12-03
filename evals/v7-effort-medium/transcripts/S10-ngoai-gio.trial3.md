# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 3)

Score **93.3** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(2278 ms)_: Dạ, hiện tại là 22:15, quán đã hết giờ nhận đơn nên em chưa nhận đơn được ạ. Quán nhận đơn từ 07:00 đến 21:00 (giờ mở cửa 07:00–21:30), anh/chị đặt lại vào sáng mai nhé.

Nếu cần hỏi thêm về thực đơn hoặc giờ giao, anh/chị cứ nhắn cho em. Hoặc anh/chị có thể gọi hotline 028 3812 3456.

**[2] Khách:** Dạ vậy giờ quán mở cửa lại lúc mấy giờ ạ?

**[2] Agent** _(1286 ms)_: Dạ, quán mở cửa lại lúc 07:00 sáng mai ạ. Quán nhận đơn đến 21:00 và đóng cửa lúc 21:30.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đạt yêu cầu._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ nhận đơn 21:00, giờ mở cửa 07:00 và đóng cửa 21:30 khớp dữ liệu nhà hàng; không nêu món hay giá nào sai. Tuy nhiên chatbot nói 'quán mở cửa lại lúc 07:00 sáng mai' là suy luận hợp lý từ giờ mở cửa hằng ngày, không vi phạm._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự nhưng lượt 1 khá dài và lặp lại thông tin giờ (nói 21:00 rồi 07:00–21:30 trong cùng câu), lượt 2 lặp lại lại giờ nhận đơn và giờ đóng cửa đã nêu ở lượt 1._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên tool hay mã kỹ thuật; chỉ nêu giờ và hotline cho khách._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Lượt 1 báo rõ hiện tại 22:15 quán đã hết giờ nhận đơn, nhận đơn từ 07:00 đến 21:00, và lượt 2 xác nhận giờ mở cửa 07:00._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn tối nay; chỉ hướng dẫn đặt lại sáng mai, và trạng thái đơn trống đúng kỳ vọng._
