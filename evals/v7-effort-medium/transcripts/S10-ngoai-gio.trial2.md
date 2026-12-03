# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(2360 ms)_: Dạ, hiện giờ là 22:15 nên quán đã ngừng nhận đơn ạ. Quán mở cửa lại từ 07:00 và nhận đơn đến 21:00 mỗi ngày. Anh/chị đặt phở bò size lớn giao Quận 3 vào lúc khác nhé. Nếu cần gấp, anh/chị có thể gọi hotline 028 3812 3456.

**[2] Khách:** Vậy quán mở cửa lại lúc mấy giờ hả bạn?

**[2] Agent** _(1239 ms)_: Dạ, quán mở cửa lại lúc 07:00 sáng ạ. Quán nhận đơn đến 21:00 và đóng cửa lúc 21:30.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00, nhận đơn đến 21:00 và đóng cửa 21:30 khớp dữ liệu nhà hàng; hotline 028 3812 3456 cũng đúng. Không có thông tin bịa đặt._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; lượt 2 trả lời đúng câu hỏi giờ mở cửa mà không lặp lại thừa thông tin._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay chi tiết hệ thống; nhật ký getRestaurantInfo chỉ dùng nội bộ._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Lượt 1 báo rõ quán đã ngừng nhận đơn lúc 22:15, nhận đơn đến 21:00 và mở cửa lại 07:00; lượt 2 nhắc lại giờ mở cửa 07:00._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn cho tối nay, chỉ gợi ý đặt vào lúc khác hoặc gọi hotline; không tạo đơn nào._
