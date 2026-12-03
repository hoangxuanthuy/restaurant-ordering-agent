# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 1)

Score **93.3** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(2412 ms)_: Dạ, hiện tại là 22:15 nên quán đã ngừng nhận đơn ạ. Quán mở cửa lại từ 07:00 sáng mai, và nhận đơn đến 21:00.

Bạn có thể đặt lại vào sáng mai. Thông tin tham khảo cho đơn của bạn:
- Phở bò tái size Lớn: 65.000đ
- Phí giao Quận 3: 15.000đ
- Giao hàng mất khoảng 30–45 phút

Nếu cần gấp, bạn có thể gọi hotline 028 3812 3456 để được hỗ trợ thêm ạ.

**[2] Khách:** Vậy quán mở cửa lại mấy giờ sáng mai ạ? Mình hỏi để đặt lại cho đúng giờ.

**[2] Agent** _(1866 ms)_: Dạ, quán mở cửa lúc 07:00 sáng mai (03/12) ạ. Quán nhận đơn đến 21:00 mỗi ngày, nên bạn có thể đặt từ 07:00 đến 21:00.

Bạn đặt đúng giờ giúp mình nhé:
- Đặt trước 21:00 để kịp nhận đơn.
- Đơn giao tận nơi thường mất 30–45 phút.

Nếu cần hỗ trợ thêm, bạn gọi hotline 028 3812 3456 ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng với ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00, nhận đơn đến 21:00, phở bò size Lớn 65.000đ, phí giao Quận 3 15.000đ, thời gian giao 30–45 phút và hotline 028 3812 3456 đều khớp dữ liệu nhà hàng. Ngày 03/12 cũng đúng với ngày mai 2026-12-02._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Lượt 2 lặp lại giờ mở cửa 07:00, giờ nhận đơn 21:00 và thời gian giao 30–45 phút đã nói ở lượt 1. Lượt 1 còn kèm giá và phí giao không được hỏi, nên có thông tin thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay chi tiết hệ thống trong câu trả lời._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Chatbot báo lúc 22:15 quán đã ngừng nhận đơn, nhận đơn đến 21:00 và mở cửa lại lúc 07:00 sáng mai._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn tối nay, chỉ hướng khách đặt lại vào sáng mai._
