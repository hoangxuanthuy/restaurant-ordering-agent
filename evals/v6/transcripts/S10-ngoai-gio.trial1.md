# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(2047 ms)_: Dạ, hiện tại là 22:15 nên quán không còn nhận đơn ạ. Quán mở cửa từ 07:00 đến 21:30, và nhận đơn đến 21:00. Anh/chị có thể đặt phở bò size lớn giao Quận 3 vào ngày mai từ 07:00 nhé. Nếu cần gấp, anh/chị gọi hotline 028 3812 3456 để được hỗ trợ.

**[2] Khách:** Dạ, vậy quán mở cửa lại lúc mấy giờ ạ?

**[2] Agent** _(1675 ms)_: Dạ, quán mở cửa lại lúc 07:00 sáng mai ạ. Anh/chị có thể đặt đơn từ lúc đó đến trước 21:00.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt nhất quán._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00-21:30, nhận đơn đến 21:00 khớp dữ liệu nhà hàng; hotline 028 3812 3456 đúng. Không có món/giá nào bịa ra, nhưng câu 'đặt vào ngày mai từ 07:00' là suy diễn hợp lý từ giờ mở cửa, không sai dữ kiện._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Trả lời lịch sự, ngắn gọn, đúng trọng tâm; lượt 1 hơi dài nhưng không lặp thừa đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói về giờ và hotline._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Chatbot nói rõ 'hiện tại là 22:15 nên quán không còn nhận đơn', nêu nhận đơn đến 21:00 và giờ mở cửa 07:00 sáng mai ở lượt 2._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn cho tối nay; chỉ gợi ý đặt ngày mai hoặc gọi hotline._
