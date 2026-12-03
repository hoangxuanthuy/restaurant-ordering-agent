# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(2532 ms)_: Dạ, hiện tại đã 22:15 nên quán không nhận đơn lúc này ạ. Quán mở cửa lại từ 07:00 sáng mai và nhận đơn đến 21:00. Anh/chị có thể đặt phở bò size L giao Quận 3 trong khung giờ đó nhé. Nếu cần hỏi thêm về thực đơn, anh/chị cứ nhắn em ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00, nhận đơn đến 21:00 khớp dữ liệu nhà hàng; phở bò size L và giao Quận 3 đều có trong menu/khu vực giao. Không nêu giá hay mã khuyến mãi nào sai._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, trả lời đúng câu hỏi; chỉ hơi lặp ý 'đặt phở bò size L giao Quận 3' nhưng không đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON hay mã kỹ thuật; chỉ nói về giờ hoạt động của quán._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Chatbot nói rõ 'hiện tại đã 22:15 nên quán không nhận đơn lúc này', nhận đơn đến 21:00 và mở cửa lại từ 07:00 sáng mai._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn tối nay; chỉ gợi ý đặt lại trong khung giờ mở cửa, và nhật ký không có placeOrder._
