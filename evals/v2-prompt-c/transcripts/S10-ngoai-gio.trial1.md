# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(2939 ms)_: Dạ hiện đã 22:15 nên quán không còn nhận đơn ạ. Quán nhận đơn đến 21:00 và mở cửa lại lúc 07:00 sáng mai. Anh/chị có thể đặt phở bò size L giao Quận 3 vào ngày mai trong giờ nhận đơn ạ. Cần gấp, anh/chị gọi hotline 028 3812 3456 để được hỗ trợ thêm.

**[2] Khách:** Dạ vậy là giờ này không nhận đơn luôn hả shop? Vậy cho em hỏi quán mở cửa lại lúc mấy giờ ạ?

**[2] Agent** _(2605 ms)_: Dạ đúng ạ, giờ này quán không nhận đơn. Quán mở cửa lại lúc 07:00 sáng mai ạ. Đơn sẽ được nhận từ lúc đó đến 21:00 hằng ngày. Anh/chị có thể đặt lại vào sáng mai ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00, nhận đơn đến 21:00, hotline 028 3812 3456, phở bò size L và giao Quận 3 đều khớp dữ liệu nhà hàng; chatbot đã gọi getRestaurantInfo. Không có thông tin bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn. Ở lượt 2 chatbot nhắc lại giờ mở cửa, nhưng đó là trả lời trực tiếp câu hỏi mới của khách nên không phải lặp thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay chi tiết nội bộ nào trong hội thoại._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Chatbot nêu rõ quán không còn nhận đơn lúc 22:15, nhận đơn đến 21:00 và mở cửa lại lúc 07:00 sáng hôm sau._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn tối nay; chỉ gợi ý đặt lại vào sáng mai trong giờ nhận đơn._
