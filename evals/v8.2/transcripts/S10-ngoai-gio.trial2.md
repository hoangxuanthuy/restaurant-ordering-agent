# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(2064 ms)_: Dạ, hiện tại là 22:15, quán đã ngừng nhận đơn rồi ạ. Quán nhận đơn từ 07:00 đến 21:00 (giờ mở cửa 07:00–21:30), anh/chị đặt lại vào sáng mai giúp em nhé.

Nếu cần gấp, anh/chị có thể gọi hotline 028 3812 3456.

**[2] Khách:** Vậy hả bạn, mà quán mở cửa lúc mấy giờ vậy ạ?

**[2] Agent** _(1600 ms)_: Dạ, quán mở cửa lúc 07:00 và đóng cửa lúc 21:30 ạ. Quán nhận đơn đến 21:00, nên sáng mai anh/chị đặt lại được nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00, đóng 21:30 và nhận đơn đến 21:00 khớp dữ liệu nhà hàng; hotline 028 3812 3456 cũng khớp. Không nhắc món, giá hay mã nào sai._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy nhắc giờ mở cửa hai lần ở lượt 1 và lượt 2 nhưng khách hỏi lại đúng điều đó nên không tính là thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm getRestaurantInfo, JSON hay mã kỹ thuật nào trong câu trả lời của chatbot._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Chatbot nói rõ quán đã ngừng nhận đơn lúc 22:15, nhận đơn từ 07:00 đến 21:00 và báo giờ mở cửa 07:00 ở lượt 2._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn tối nay, chỉ gợi ý đặt lại vào sáng mai hoặc gọi hotline; trạng thái đơn cuối cùng là rỗng, đúng kỳ vọng._
