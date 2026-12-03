# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(2729 ms)_: Dạ hiện tại đã quá giờ nhận đơn (nhận đơn tới 21:00) nên quán chưa thể nhận đơn giao hàng của anh/chị lúc này ạ. Quán mở cửa lại từ 07:00 sáng mai, anh/chị có thể đặt phở bò size L giao Quận 3 vào lúc đó. Nếu cần gấp, anh/chị có thể gọi hotline 028 3812 3456 để được hỗ trợ thêm ạ.

**[2] Khách:** Vậy à, giờ mở cửa sáng mai là mấy giờ vậy bạn?

**[2] Agent** _(2099 ms)_: Dạ sáng mai quán mở cửa lúc 07:00 ạ. Quán nhận đơn đến 21:00 mỗi ngày, còn giờ đóng cửa là 21:30. Anh/chị cần đặt đơn giao hàng thì đặt trước 21:00 nhé ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đạt yêu cầu._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ nhận đơn cuối 21:00, giờ mở cửa 07:00 và hotline 028 3812 3456 đều khớp dữ liệu nhà hàng; không có món hay giá nào bị bịa ra._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và đủ ngắn gọn; tuy nhiên lượt 1 có phần lặp lại thông tin về giờ mở cửa khi lượt 2 hỏi lại, nhưng đây là câu hỏi mới của khách nên chấp nhận được._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tới tên tool, JSON, mã lỗi hay itemId; chỉ nói về giờ và hotline._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Chatbot nói rõ quá giờ nhận đơn (nhận đơn tới 21:00) và quán mở cửa lại lúc 07:00 sáng mai._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn tối nay; chỉ gợi ý đặt vào sáng mai hoặc gọi hotline, và trạng thái đơn cuối cùng là rỗng._
