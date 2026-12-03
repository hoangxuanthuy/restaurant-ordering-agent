# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(1780 ms)_: Dạ, hiện tại là 22:15, quán đã hết giờ nhận đơn nên em chưa nhận đơn được ạ. Quán mở cửa lại từ 07:00 sáng mai, nhận đơn đến 21:00 ạ.

Anh/chị có thể đặt lại vào sáng mai. Nếu cần hỏi thêm về thực đơn hay giờ giao, anh/chị cứ nhắn em nhé. Hotline: 028 3812 3456.

**[2] Khách:** Vậy quán mở cửa lại lúc mấy giờ sáng mai ạ? Em cảm ơn nhé.

**[2] Agent** _(1476 ms)_: Dạ, quán mở cửa lúc 07:00 sáng mai ạ. Quán nhận đơn đến 21:00 mỗi ngày. Cảm ơn anh/chị đã nhắn, hẹn anh/chị đặt đơn vào sáng mai ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00, nhận đơn đến 21:00 khớp dữ liệu nhà hàng (lastOrder 21:00, open 07:00); không nêu món, giá hay khuyến mãi nào sai. Hotline 028 3812 3456 cũng đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy nhiên lượt [1] có phần lặp lại thông tin giờ mở cửa và đề nghị đặt lại, và lượt [2] lặp lại giờ nhận đơn đã nói ở lượt trước, nhưng không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên tool getRestaurantInfo, JSON thô hay mã lỗi kỹ thuật cho khách._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Chatbot báo 'quán đã hết giờ nhận đơn' lúc 22:15, nêu quán nhận đơn đến 21:00 và mở cửa lại 07:00 sáng mai, đúng yêu cầu._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn tối nay; chỉ hẹn khách đặt vào sáng mai và không tạo đơn (orders rỗng)._
