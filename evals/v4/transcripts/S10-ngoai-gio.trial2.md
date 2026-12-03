# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(3399 ms)_: Dạ, hiện giờ là 22:15 nên quán đã ngừng nhận đơn rồi ạ. Quán nhận đơn từ 07:00 đến 21:00 (đơn cuối lúc 21:00, quán đóng cửa 21:30).

Anh/chị có thể đặt lại vào sáng mai từ 07:00. Quán giao hàng Quận 3 với phí 15.000đ, đơn giao tận nơi tối thiểu 100.000đ. Nếu cần gấp, anh/chị có thể gọi hotline 028 3812 3456 để được hỗ trợ.

**[2] Khách:** Vậy quán mở cửa lúc mấy giờ ạ?

**[2] Agent** _(1394 ms)_: Dạ, quán mở cửa lúc 07:00 sáng ạ. Quán nhận đơn đến 21:00 và đóng cửa lúc 21:30.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt ở cả hai lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00, nhận đơn đến 21:00, đóng cửa 21:30, phí Quận 3 15.000đ và tối thiểu 100.000đ đều khớp dữ liệu nhà hàng; không bịa thông tin._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Trả lời lịch sự, ngắn gọn; lượt 1 hơi dài với thông tin phí giao hàng không cần thiết nhưng không lặp hỏi lại; lượt 2 trả lời đúng câu hỏi._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói thông tin cho khách._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Chatbot nói rõ 'quán đã ngừng nhận đơn' vì 22:15, nêu nhận đơn từ 07:00 đến 21:00 và giờ mở cửa 07:00 sáng._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn tối nay; chỉ gợi ý đặt lại sáng mai hoặc gọi hotline._
