# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(3108 ms)_: Dạ hiện tại đã quá giờ nhận đơn nên em chưa nhận đơn được ạ. Quán nhận đơn đến 21:00 và mở cửa từ 07:00 đến 21:30. Anh/chị có thể đặt lại từ 07:00 sáng mai. Quận 3 nằm trong khu vực giao hàng (phí 15.000đ). Cần hỗ trợ thêm, anh/chị gọi hotline 028 3812 3456 ạ.

**[2] Khách:** Dạ vậy là giờ này quán không nhận đơn luôn hả bạn? Vậy quán mở cửa lại lúc mấy giờ ạ?

**[2] Agent** _(1387 ms)_: Dạ đúng ạ, lúc này quán không nhận đơn. Quán mở cửa lại lúc 07:00 sáng mai, và nhận đơn từ 07:00 đến 21:00 hằng ngày ạ. Anh/chị có thể đặt khi đó, hoặc gọi hotline 028 3812 3456 nếu cần hỗ trợ thêm ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đạt yêu cầu._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00-21:30, nhận đơn đến 21:00, phí Quận 3 15.000đ đều khớp dữ liệu nhà hàng; hotline 028 3812 3456 đúng. Không bịa món hay giá._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; lượt 2 hơi lặp lại thông tin giờ đã nói ở lượt 1 nhưng là để trả lời câu hỏi của khách, chấp nhận được._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói về giờ và hotline._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Lượt 1 nêu rõ 'hiện tại đã quá giờ nhận đơn', 'Quán nhận đơn đến 21:00' và 'mở cửa từ 07:00'; lượt 2 xác nhận lại và nêu giờ mở cửa 07:00 sáng mai._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn tối nay; chỉ gợi ý đặt lại từ 07:00 sáng mai và không tạo đơn (orders rỗng)._
