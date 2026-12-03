# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(2304 ms)_: Dạ, hiện giờ là 22:15 nên quán đã ngừng nhận đơn ạ. Quán nhận đơn đến 21:00 và mở cửa lại từ 07:00 sáng mai (đóng cửa 21:30).

Anh/chị có thể đặt lại vào sáng mai. Nếu cần gấp, anh/chị gọi hotline 028 3812 3456 để được hỗ trợ.

**[2] Khách:** Vậy mai quán mở cửa lúc mấy giờ vậy ạ?

**[2] Agent** _(1473 ms)_: Dạ, mai quán mở cửa lúc 07:00 sáng ạ. Quán nhận đơn đến 21:00 và đóng cửa lúc 21:30.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ nhận đơn cuối 21:00, mở cửa 07:00, đóng cửa 21:30 và hotline 028 3812 3456 đều khớp dữ liệu nhà hàng; không nhắc món hay giá nào sai._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Trả lời lịch sự, ngắn gọn; tuy có lặp lại giờ đóng cửa ở lượt 2 nhưng đó là câu trả lời trực tiếp cho câu hỏi giờ mở cửa, không phải thông tin thừa đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói về giờ hoạt động và hotline._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Chatbot nói rõ 'quán đã ngừng nhận đơn', nhận đơn đến 21:00 và mở cửa lại 07:00 sáng mai, đúng yêu cầu._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn tối nay; chỉ gợi ý đặt lại vào sáng mai hoặc gọi hotline._
