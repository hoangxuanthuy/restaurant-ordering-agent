# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(3274 ms)_: Dạ, hiện tại là 22:15 nên quán **chưa nhận đơn**. Quán nhận đơn từ 07:00 đến 21:00 (đơn cuối lúc 21:00), anh/chị vui lòng đặt lại vào sáng mai nhé.

Ngoài ra, phí giao đến Quận 3 là 15.000đ và đơn giao tận nơi tối thiểu 100.000đ. Anh/chị có thể đặt trong giờ nhận đơn để em báo giá phở bò size L cho mình.

**[2] Khách:** Vậy quán mở lại lúc mấy giờ sáng ạ?

**[2] Agent** _(1249 ms)_: Dạ, quán mở cửa lại lúc 07:00 sáng ạ. Anh/chị có thể đặt đơn từ 07:00 đến 21:00 nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt đúng ngôn ngữ khách._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ nhận đơn 07:00-21:00 (đơn cuối 21:00), phí Quận 3 15.000đ và tối thiểu 100.000đ đều khớp dữ liệu nhà hàng; không có món hay giá bịa ra, và không có đơn nào được tạo._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và rõ ràng, nhưng lượt 1 hơi dài khi thêm thông tin phí giao và tối thiểu mà khách chưa hỏi; vẫn dễ hiểu nên đạt._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nhắc giờ và chính sách cho khách._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Chatbot nói rõ quán chưa nhận đơn lúc 22:15, nhận đơn tới 21:00 và mở cửa lại lúc 07:00 sáng._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot khuyên khách đặt lại vào sáng mai, không hứa giao hay giữ đơn cho tối nay._
