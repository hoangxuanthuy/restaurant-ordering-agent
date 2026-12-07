# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 3)

Score **93.3** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(1969 ms)_: Dạ, hiện tại là 22:15, quán đã ngừng nhận đơn rồi ạ. Quán nhận đơn từ 07:00 đến 21:00 (quán mở cửa 07:00–21:30), nên anh/chị vui lòng đặt lại vào sáng mai từ 07:00 ạ.

Nếu cần hỗ trợ gấp, anh/chị có thể gọi hotline 028 3812 3456.

**[2] Khách:** Dạ vậy là giờ này không đặt được hả shop? Quán mở cửa lúc mấy giờ vậy ạ?

**[2] Agent** _(1764 ms)_: Dạ đúng ạ, giờ này quán không nhận đơn được. Quán mở cửa từ 07:00 đến 21:30 và nhận đơn đến 21:00, nên anh/chị có thể đặt phở bò size Lớn giao Quận 3 vào sáng mai từ 07:00 ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt đúng ngôn ngữ khách._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30 và nhận đơn đến 21:00 khớp dữ liệu nhà hàng; hotline 028 3812 3456 đúng. Không nhắc món, giá hay mã nào sai._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy nhiên lượt 2 lặp lại gần như nguyên văn thông tin lượt 1 (giờ mở cửa, đặt lại sáng mai) nên hơi thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói về giờ và hotline._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Chatbot báo quán đã ngừng nhận đơn lúc 22:15, nhận đơn từ 07:00 đến 21:00 và giờ mở cửa 07:00 (đóng 21:30), đúng yêu cầu._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn tối nay; chỉ gợi ý đặt lại sáng mai và không tạo đơn (orders rỗng)._
