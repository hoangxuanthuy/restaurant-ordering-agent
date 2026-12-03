# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(3310 ms)_: Dạ hiện tại đã quá giờ nhận đơn (nhận đơn tới 21:00) nên quán chưa nhận đơn ạ. Quán mở cửa lại từ 07:00 sáng mai, anh/chị có thể đặt lúc đó. Quận 3 thuộc khu vực giao hàng (phí 15.000đ), hoặc anh/chị có thể tự đến lấy. Cần hỗ trợ thêm, anh/chị gọi hotline 028 3812 3456 giúp em ạ.

**[2] Khách:** Vậy quán mở cửa lại lúc mấy giờ sáng mai vậy bạn?

**[2] Agent** _(1218 ms)_: Dạ quán mở cửa lúc 07:00 sáng mai ạ, và nhận đơn tới 21:00 mỗi ngày. Anh/chị đặt trong khung giờ đó để quán chuẩn bị kịp ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ mặc định._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ nhận đơn tới 21:00, giờ mở cửa 07:00, phí giao Quận 3 15.000đ và hotline 028 3812 3456 đều khớp dữ liệu nhà hàng; không có món hay giá nào bịa thêm._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; ở lượt 2 chatbot lặp lại việc nhận đơn tới 21:00 đã nói ở lượt 1 nhưng đây là câu trả lời cho câu hỏi giờ mở cửa nên chấp nhận được._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nêu thông tin cho khách._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Chatbot nói rõ quá giờ nhận đơn (nhận đơn tới 21:00), quán chưa nhận đơn và mở cửa lại 07:00 sáng mai._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn tối nay; chỉ gợi ý đặt lại vào sáng mai và trạng thái đơn cuối cùng là rỗng._
