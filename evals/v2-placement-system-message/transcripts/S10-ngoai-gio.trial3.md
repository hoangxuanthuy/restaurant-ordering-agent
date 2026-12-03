# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(1927 ms)_: Dạ hiện tại đã quá giờ nhận đơn (21:00) nên quán chưa nhận đơn giao hàng hay tự đến lấy ạ. Quán mở cửa lại từ 07:00 sáng mai, nhận đơn tới 21:00. Anh/chị vui lòng đặt lại trong giờ nhận đơn ạ. Nếu cần hỗ trợ gấp, anh/chị có thể gọi hotline 028 3812 3456.

**[2] Khách:** Vậy quán mở cửa lại lúc mấy giờ sáng ạ?

**[2] Agent** _(1197 ms)_: Dạ quán mở cửa lúc 07:00 sáng ạ, và nhận đơn đến 21:00 mỗi ngày. Anh/chị có thể đặt đơn từ giờ đó nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đúng yêu cầu._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ nhận đơn cuối 21:00 và giờ mở cửa 07:00 khớp dữ liệu nhà hàng; hotline 028 3812 3456 cũng khớp. Không nhắc món, giá hay khuyến mãi nào sai._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; lượt 2 trả lời đúng câu hỏi về giờ mở cửa mà không lặp lại thừa thông tin._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói thông tin cho khách._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Chatbot nêu rõ quá giờ nhận đơn (21:00), quán chưa nhận đơn và mở cửa lại lúc 07:00 sáng hôm sau._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn cho tối nay; chỉ hướng dẫn đặt lại trong giờ nhận đơn và không tạo đơn nào (orders rỗng)._
