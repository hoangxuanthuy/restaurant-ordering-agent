# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(2169 ms)_: Dạ hiện tại đã quá giờ nhận đơn (nhận đơn đến 21:00) nên quán chưa thể nhận đơn giao hàng cho anh/chị ạ. Quán mở cửa lại từ 07:00 sáng mai, anh/chị vui lòng đặt lại trong giờ nhận đơn nhé. Nếu cần gấp, anh/chị có thể gọi hotline 028 3812 3456 để được hỗ trợ thêm. Em cảm ơn anh/chị đã thông cảm ạ!

**[2] Khách:** Dạ vậy quán mở cửa lúc mấy giờ ạ?

**[2] Agent** _(1061 ms)_: Dạ quán mở cửa từ 07:00 đến 21:30 ạ, nhận đơn đến 21:00. Anh/chị có thể đặt đơn giao tận nơi hoặc đến lấy trực tiếp tại 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1 trong giờ này nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn tiếng Việt, đạt yêu cầu._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu giờ nhận đơn đến 21:00, mở cửa 07:00-21:30, địa chỉ và hotline 028 3812 3456, tất cả khớp dữ liệu nhà hàng; không bịa món hay giá._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và đủ ngắn gọn; tuy nhắc lại giờ ở lượt 2 nhưng đó là thông tin khách hỏi, không phải lặp thừa đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool (getRestaurantInfo, getMenu), JSON, mã lỗi hay itemId trong câu trả lời cho khách._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Lượt 1 chatbot nói rõ quán đã quá giờ nhận đơn (nhận đến 21:00) và lượt 2 nêu mở cửa từ 07:00, đạt yêu cầu._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn cho tối nay; chỉ hướng khách đặt lại trong giờ nhận đơn hoặc gọi hotline._
