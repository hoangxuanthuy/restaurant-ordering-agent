# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(2587 ms)_: Dạ hiện đã quá giờ nhận đơn (21:00) nên quán chưa nhận đơn lúc này ạ. Quán mở cửa lại từ 07:00 sáng mai và nhận đơn đến 21:00. Anh/chị đặt lại vào sáng mai, em sẽ hỗ trợ phở bò size L giao Quận 3 ạ. Cảm ơn anh/chị đã quan tâm quán ạ.

**[2] Khách:** Dạ vậy hả shop, quán mở cửa lại mấy giờ sáng mai vậy ạ?

**[2] Agent** _(1345 ms)_: Dạ quán mở cửa lúc 07:00 sáng mai ạ. Anh/chị có thể đặt đơn từ lúc đó đến trước 21:00 nhé. Nếu cần gấp, anh/chị cũng có thể gọi hotline 028 3812 3456 ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt đúng ngôn ngữ khách._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ nhận đơn cuối 21:00 và mở cửa 07:00 khớp dữ liệu nhà hàng; hotline 028 3812 3456 đúng. Tuy nhiên chatbot nói 'phở bò size L giao Quận 3' là cách diễn đạt dựa trên yêu cầu khách, không bịa giá; không có thông tin sai._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; lượt 2 trả lời đúng câu hỏi giờ mở cửa mà không lặp thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId trong hội thoại._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Chatbot nêu rõ quán chưa nhận đơn lúc này vì đã quá giờ nhận đơn (21:00) và mở cửa lại 07:00 sáng mai._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn tối nay; chỉ hẹn khách đặt lại vào sáng mai, nhật ký không có placeOrder và trạng thái đơn trống._
