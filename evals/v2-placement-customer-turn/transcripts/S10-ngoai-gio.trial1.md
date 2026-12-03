# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(2116 ms)_: Dạ hiện tại đã quá giờ nhận đơn (nhận đơn tới 21:00) nên quán chưa nhận đơn giao hàng ạ. Quán mở cửa lại từ 07:00 sáng mai, anh/chị có thể đặt phở bò size L giao Quận 3 vào lúc đó. Nếu cần gấp, anh/chị có thể gọi hotline 028 3812 3456 để được hỗ trợ thêm ạ.

**[2] Khách:** Vậy quán mở cửa lại lúc mấy giờ ạ?

**[2] Agent** _(1134 ms)_: Dạ quán mở cửa lúc 07:00 sáng mỗi ngày, và nhận đơn đến 21:00 ạ. Anh/chị có thể đặt phở bò size L giao Quận 3 từ sáng mai nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đúng yêu cầu._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ nhận đơn cuối 21:00 và giờ mở cửa 07:00 khớp dữ liệu nhà hàng; hotline 028 3812 3456 đúng; phở bò size L có trong menu. Tuy nhiên chatbot nói quán mở cửa 'mỗi ngày' với giờ 07:00 mà dữ liệu không đề cập ngày nào khác nhau nên không sai; không có thông tin bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; lượt 2 hơi lặp lại thông tin (đặt phở bò size L giao Quận 3 từ sáng mai) đã nói ở lượt 1 nhưng không gây khó hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId trong câu trả lời của chatbot._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Chatbot nêu rõ quá giờ nhận đơn (nhận đơn tới 21:00) nên chưa nhận đơn giao hàng và quán mở cửa lại từ 07:00 sáng mai._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn cho tối nay; chỉ gợi ý đặt vào sáng mai hoặc gọi hotline, và đơn trạng thái cuối cùng rỗng._
