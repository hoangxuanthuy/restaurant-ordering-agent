# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(3336 ms)_: Dạ, hiện tại quán **không nhận đơn** vì đã qua giờ nhận đơn cuối.

- Giờ nhận đơn: **07:00 – 21:00** (đơn cuối lúc 21:00)
- Quán mở cửa đến 21:30.

Anh/chị có thể đặt lại từ **7:00 sáng mai** (3/12). Nếu cần gấp, anh/chị gọi hotline **028 3812 3456**. Em rất tiếc vì chưa thể nhận đơn phở bò lúc này ạ.

**[2] Khách:** Dạ vậy quán mở cửa tới mấy giờ ạ?

**[2] Agent** _(1358 ms)_: Dạ, quán mở cửa đến **21:30** tối nay ạ. Tuy nhiên, đơn cuối chỉ nhận đến **21:00**, nên hiện tại (22:15) quán chưa nhận đơn được. Anh/chị có thể đặt từ 07:00 sáng mai nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đạt yêu cầu._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ nhận đơn 07:00–21:00, đơn cuối 21:00 và giờ đóng cửa 21:30 khớp dữ liệu nhà hàng; hotline 028 3812 3456 cũng đúng. Không bịa món hay giá._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; tuy nhắc lại giờ ở lượt 2 (21:30 và 21:00) nhưng đó là câu trả lời trực tiếp cho câu hỏi mới của khách nên chấp nhận được, nhưng hơi dài dòng so với yêu cầu ngắn gọn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói về chính sách và giờ mở cửa._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Chatbot nêu rõ quán không nhận đơn vì đã qua giờ nhận đơn cuối (21:00) và giờ nhận đơn từ 07:00 sáng mai._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn tối nay, chỉ hướng khách đặt lại sáng mai hoặc gọi hotline; nhật ký không có placeOrder và trạng thái đơn trống._
