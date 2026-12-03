# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 1)

Score **93.3** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(2108 ms)_: Dạ, hiện tại là 22:15, quán đã hết giờ nhận đơn nên em chưa nhận đơn được ạ. Quán mở cửa lại lúc 07:00 sáng mai (nhận đơn đến 21:00), anh/chị có thể đặt lại khi đó.

Nếu cần hỗ trợ thêm, anh/chị có thể gọi hotline 028 3812 3456. Cảm ơn anh/chị đã quan tâm đến Bếp Nhà Mình ạ!

**[2] Khách:** Vậy quán mở cửa lại lúc mấy giờ sáng mai vậy ạ?

**[2] Agent** _(1298 ms)_: Dạ, quán mở cửa lúc 07:00 sáng mai ạ. Quán nhận đơn đến 21:00 và đóng cửa lúc 21:30.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00, nhận đơn đến 21:00 và đóng cửa 21:30 khớp dữ liệu nhà hàng; hotline 028 3812 3456 đúng. Không nêu món, giá hay khuyến mãi nào sai._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy nhiên ở lượt [2] chatbot lặp lại gần như nguyên văn thông tin giờ mở cửa đã nêu ở lượt [1] và phần hotline/cảm ơn ở lượt [1] hơi dài dòng._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên tool (getRestaurantInfo), JSON thô, mã lỗi hay itemId cho khách._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Chatbot nói rõ 22:15 quán đã hết giờ nhận đơn, nhận đơn đến 21:00, và mở cửa lại lúc 07:00 sáng mai._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn tối nay; chỉ gợi ý đặt lại vào sáng mai._
