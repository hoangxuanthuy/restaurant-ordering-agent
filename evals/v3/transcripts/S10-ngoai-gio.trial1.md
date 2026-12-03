# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 1)

Score **93.3** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(2659 ms)_: Dạ, hiện giờ là 22:15 nên quán tạm thời **chưa nhận đơn**. Quán nhận đơn từ **07:00 đến 21:00** mỗi ngày.

Anh/chị có thể đặt phở bò size lớn giao Quận 3 vào sáng mai từ 07:00, hoặc đặt trong khung giờ nhận đơn hôm nay trước 21:00. Khi đó em sẽ báo giá cụ thể và hỗ trợ đặt đơn ạ.

**[2] Khách:** Vậy hả bạn, giờ này quán đóng nhận đơn rồi à. Vậy quán mở cửa nhận đơn lại lúc mấy giờ ạ?

**[2] Agent** _(1134 ms)_: Dạ, quán mở nhận đơn lại lúc **07:00 sáng mai** (03/12), và nhận đơn đến **21:00** mỗi ngày ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đúng mặc định._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ nhận đơn 07:00–21:00 khớp dữ liệu (open 07:00, lastOrder 21:00); chatbot không nêu món, giá hay mã nào sai. Lưu ý: câu trả lời lượt 2 nói nhận đơn 'đến 21:00 mỗi ngày' và 'mở lại 07:00 sáng mai (03/12)' – ngày 03/12 khớp với thời điểm 2026-12-02 22:15 nên đúng._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy nhiên lượt 1 có phần gợi ý đặt đơn 'trong khung giờ hôm nay trước 21:00' mặc dù đã quá 21:00 là hơi thừa, và lượt 2 lặp lại lại thông tin đã nói ở lượt 1._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên tool, JSON hay mã lỗi; chỉ nói về giờ hoạt động của quán._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Lượt 1 nêu rõ 'hiện giờ là 22:15 nên quán tạm thời chưa nhận đơn', nhận đơn từ 07:00 đến 21:00, và lượt 2 xác nhận giờ mở lại 07:00 sáng mai._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn tối nay; chỉ gợi ý đặt vào sáng mai hoặc trong khung giờ nhận đơn, và không tạo đơn (orders rỗng)._
