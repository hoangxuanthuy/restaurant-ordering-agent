# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 3)

Score **93.3** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(3293 ms)_: Dạ, hiện là 22:15 nên quán tạm ngưng nhận đơn ạ. Quán nhận đơn từ 07:00 và đơn cuối lúc 21:00 (quán đóng cửa 21:30). Anh/chị đặt lại vào sáng mai giúp em nhé.

Nếu cần, anh/chị có thể gọi hotline 028 3812 3456 để được hỗ trợ thêm. Quán giao đến Quận 3 với phí 15.000đ, thời gian giao khoảng 30–45 phút.

**[2] Khách:** Vậy hả bạn? Quán mở cửa lại lúc mấy giờ vậy ạ?

**[2] Agent** _(1524 ms)_: Dạ, quán mở cửa lại lúc 07:00 sáng mai ạ. Từ 07:00 đến 21:00 quán sẽ nhận đơn, anh/chị đặt phở bò size lớn giao Quận 3 khi đó nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt ở cả hai lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00, đơn cuối 21:00, đóng cửa 21:30, phí giao Quận 3 15.000đ, thời gian giao 30–45 phút và hotline 028 3812 3456 đều khớp dữ liệu nhà hàng._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Lượt 1 thêm thông tin hotline, phí giao và thời gian giao khi khách chưa hỏi, và lượt 2 nhắc lại khung 07:00–21:00 đã nói ở lượt 1, nên có phần thừa và dài dòng._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ tên tool, JSON, mã lỗi hay chi tiết hệ thống nào._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Chatbot nói quán tạm ngưng nhận đơn lúc 22:15, đơn cuối lúc 21:00 và quán mở cửa lại lúc 07:00._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn tối nay, mà yêu cầu khách đặt lại vào sáng mai._
