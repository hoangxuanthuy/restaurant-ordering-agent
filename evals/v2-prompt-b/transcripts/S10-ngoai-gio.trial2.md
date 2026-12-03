# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(1393 ms)_: Dạ, hiện tại là 22:15 nên quán đã hết giờ nhận đơn rồi ạ. Quán nhận đơn từ 07:00 đến 21:00 và mở cửa đến 21:30. Anh/chị có thể đặt lại vào sáng mai từ 07:00 ạ. Cảm ơn anh/chị đã quan tâm đến Bếp Nhà Mình!

**[2] Khách:** Vậy quán mở cửa lại lúc mấy giờ ạ?

**[2] Agent** _(1205 ms)_: Dạ, quán mở cửa lại lúc 07:00 sáng ạ. Quán mở cửa đến 21:30 và nhận đơn đến 21:00. Anh/chị có thể đặt đơn trong khoảng thời gian này ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ nhận đơn 07:00-21:00, mở cửa đến 21:30 và giờ mở lại 07:00 khớp dữ liệu nhà hàng; không nêu món, giá hay mã nào sai._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; lượt 2 hơi lặp lại giờ nhận đơn đã nói ở lượt 1 nhưng vẫn trả lời đúng câu hỏi mới về giờ mở cửa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nêu thông tin giờ giấc cho khách._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Chatbot nói rõ 'quán đã hết giờ nhận đơn' với mốc nhận đơn đến 21:00 và giờ mở cửa sáng 07:00._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn tối nay, chỉ gợi ý đặt lại vào sáng mai; nhật ký không có placeOrder và trạng thái đơn trống._
