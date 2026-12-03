# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(2707 ms)_: Dạ, hiện tại đã quá giờ nhận đơn (21:00) nên quán chưa nhận đơn giao hàng lúc này ạ. Quán mở cửa lại từ 07:00 sáng mai (nhận đơn đến 21:00), anh/chị có thể đặt lại khi đó. Nếu cần gấp, anh/chị gọi hotline 028 3812 3456 để được hỗ trợ thêm ạ.

**[2] Khách:** Vậy hả bạn, quán mở cửa lại lúc mấy giờ sáng mai vậy ạ?

**[2] Agent** _(1401 ms)_: Dạ, quán mở cửa lúc 07:00 sáng mai ạ. Quán nhận đơn đến 21:00 mỗi ngày, anh/chị đặt trong khoảng thời gian đó nhé. Anh/chị cần em hỗ trợ gì thêm không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đúng yêu cầu._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ nhận đơn cuối 21:00 và giờ mở cửa 07:00 khớp dữ liệu nhà hàng; hotline 028 3812 3456 cũng đúng. Không có món, giá hay khuyến mãi nào bị bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; ở lượt 2 chỉ trả lời đúng câu hỏi giờ mở cửa mà không lặp lại toàn bộ thông tin đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên tool/hàm, JSON, mã lỗi hay itemId; chỉ nói về giờ và hotline._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Chatbot nói rõ quán chưa nhận đơn giao hàng lúc này vì đã quá 21:00, và báo quán mở cửa lại từ 07:00 sáng mai, nhận đơn đến 21:00._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn cho tối nay; chỉ gợi ý đặt lại vào sáng mai hoặc gọi hotline để được hỗ trợ thêm._
