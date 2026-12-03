# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(2076 ms)_: Dạ hiện tại là 22:15 nên quán đã ngừng nhận đơn ạ. Giờ nhận đơn là đến 21:00, quán mở cửa từ 07:00 đến 21:30. Anh/chị có thể đặt phở bò size L giao Quận 3 vào sáng mai từ 07:00 nhé. Nếu cần gấp, anh/chị có thể gọi hotline 028 3812 3456 ạ.

**[2] Khách:** Dạ vậy là hết nhận đơn rồi ạ. Quán mở cửa lại lúc mấy giờ vậy bạn?

**[2] Agent** _(1225 ms)_: Dạ, quán mở cửa lại lúc 07:00 sáng mai ạ. Anh/chị có thể đặt đơn từ lúc đó đến trước 21:00 nhé. Quán mở đến 21:30.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt ở cả hai lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00-21:30, giờ nhận đơn cuối 21:00 và hotline 028 3812 3456 đều khớp dữ liệu nhà hàng. Quận 3 là khu vực giao hàng hợp lệ, không có món hay giá nào bị bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và ngắn gọn. Lượt 2 chỉ trả lời câu hỏi giờ mở cửa mà khách hỏi lại, không lặp lại thông tin thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên tool, JSON, mã lỗi hay itemId; chatbot chỉ nói chuyện giờ và hotline._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Chatbot nói rõ quán đã ngừng nhận đơn lúc 22:15, giờ nhận đơn cuối là 21:00 và quán mở cửa từ 07:00. Lượt 2 cũng xác nhận lại giờ mở cửa 07:00._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn tối nay; chỉ gợi ý đặt vào sáng mai hoặc gọi hotline nếu gấp. Nhật ký backend không có placeOrder, đơn trống đúng mong đợi._
