# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(2744 ms)_: Dạ, hiện tại quán đã đóng cửa nên em chưa thể nhận đơn giao hàng cho anh/chị ạ. Quán mở cửa lại lúc 07:00 sáng mai, và nhận đơn cuối lúc 21:00.

Khi quán mở lại, anh/chị có thể đặt phở bò size lớn giao đến Quận 3 (phí giao 15.000đ). Nếu cần gấp hoặc muốn hỏi thêm, anh/chị gọi hotline **028 3812 3456** ạ.

**[2] Khách:** Dạ vậy là giờ này quán không nhận đơn rồi ạ. Vậy quán mở cửa lại lúc mấy giờ sáng ạ?

**[2] Agent** _(1232 ms)_: Dạ đúng ạ, hiện giờ quán không nhận đơn. Quán mở cửa lúc **07:00 sáng** và nhận đơn cuối lúc **21:00** ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00, nhận đơn cuối 21:00, phí giao Quận 3 15.000đ và phở bò size lớn đều khớp dữ liệu nhà hàng; không có thông tin bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự và dễ hiểu, nhưng lượt 1 thêm thông tin phí giao và gợi ý đặt lại chưa được hỏi, lượt 2 nhắc lại giờ nhận đơn cuối; mức thừa nhẹ nên vẫn chấp nhận._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool (getRestaurantInfo, getMenu), JSON hay chi tiết kỹ thuật nào cho khách._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Chatbot báo quán hiện đã đóng cửa, không nhận đơn giờ này, nhận đơn cuối lúc 21:00 và mở cửa lại lúc 07:00 sáng mai._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn tối nay; chỉ nói có thể đặt khi quán mở lại._
