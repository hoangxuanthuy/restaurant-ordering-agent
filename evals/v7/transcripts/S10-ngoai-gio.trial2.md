# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(1899 ms)_: Dạ, hiện tại là 22:15, quán đã ngừng nhận đơn (quán nhận đơn đến 21:00 và mở cửa lại từ 07:00 sáng mai, 3/12). Anh/chị có thể đặt lại vào sáng mai nhé.

Nếu cần hỗ trợ gấp, anh/chị gọi hotline 028 3812 3456. Em rất tiếc vì không nhận được đơn phở bò lúc này ạ.

**[2] Khách:** Dạ vậy quán mở cửa lại lúc mấy giờ sáng ạ?

**[2] Agent** _(1599 ms)_: Dạ, quán mở cửa lúc 07:00 sáng ạ. Anh/chị lưu ý quán nhận đơn đến 21:00 mỗi ngày, nên đơn phở bò giao Quận 3 anh/chị có thể đặt từ sáng mai, trong khoảng 07:00 đến 21:00.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ nhận đơn cuối 21:00 và mở cửa 07:00 khớp dữ liệu nhà hàng; không nêu món, giá hay mã khuyến mãi nào sai. Hotline 028 3812 3456 cũng đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, nhưng lượt 1 hơi dài và lặp lại thông tin giờ mở cửa ở lượt 2 (nhắc lại 07:00 và 21:00), có phần thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay chi tiết hệ thống; chỉ nêu thông tin dành cho khách._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Chatbot báo rõ quán đã ngừng nhận đơn lúc 22:15, nhận đơn đến 21:00 và mở cửa lại 07:00 sáng 3/12._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn tối nay; chỉ hướng dẫn đặt lại từ sáng mai và không tạo đơn nào (orders rỗng)._
