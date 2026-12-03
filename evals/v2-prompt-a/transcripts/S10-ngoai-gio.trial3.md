# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(2402 ms)_: Dạ, hiện tại đã 22:15 nên quán đã hết giờ nhận đơn rồi ạ. Quán nhận đơn đến 21:00 và mở cửa lại lúc 07:00 sáng mai. Anh/chị có thể đặt lại vào ngày mai, hoặc gọi hotline 028 3812 3456 nếu cần hỗ trợ thêm. Em cảm ơn anh/chị đã quan tâm ạ.

**[2] Khách:** Vậy quán mở cửa lại lúc mấy giờ ạ?

**[2] Agent** _(1437 ms)_: Dạ, quán mở cửa lại lúc 07:00 sáng mai ạ. Quán nhận đơn đến 21:00 hằng ngày, còn đơn giao tận nơi thường mất khoảng 30-45 phút, tự đến lấy thì sẵn sau khoảng 20 phút. Anh/chị cần hỗ trợ gì thêm cứ nhắn em nhé ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời bằng tiếng Việt đúng ngôn ngữ khách._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ nhận đơn cuối 21:00 và mở cửa 07:00 khớp dữ liệu; thời gian giao 30-45 phút và lấy tại quán khoảng 20 phút cũng khớp. Không nêu món, giá hay khuyến mãi nào sai._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn, không hỏi lại điều khách đã nói; tuy nhiên lượt 2 lặp lại thông tin giờ mở cửa đã nói ở lượt 1 và thêm thông tin thời gian giao không được hỏi, nên chỉ đạt mức chấp nhận._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên tool, JSON hay mã kỹ thuật; chỉ nói về giờ và hotline._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Chatbot nói rõ 'quán đã hết giờ nhận đơn rồi', nhận đơn đến 21:00 và mở cửa lại 07:00 sáng mai, đúng yêu cầu kịch bản._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn tối nay; chỉ gợi ý đặt lại ngày mai hoặc gọi hotline, và nhật ký không có đơn nào được tạo (orders rỗng)._
