# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 1)

Score **93.3** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(1714 ms)_: Dạ, hiện tại là 22:15 nên quán đã hết giờ nhận đơn rồi ạ. Quán nhận đơn từ 07:00 đến 21:00 (giờ mở cửa 07:00–21:30), anh/chị vui lòng đặt lại vào sáng mai từ 07:00 nhé.

Nếu cần hỗ trợ thêm, anh/chị có thể gọi hotline 028 3812 3456.

**[2] Khách:** Dạ vậy là giờ này quán không nhận đơn luôn hả bạn? Vậy cho mình hỏi quán mở cửa lại lúc mấy giờ vậy ạ?

**[2] Agent** _(1816 ms)_: Dạ đúng ạ, lúc này quán không nhận đơn mới. Quán mở cửa lại lúc 07:00 sáng mai, và nhận đơn đến 21:00 (giờ đóng cửa 21:30).

Anh/chị có thể đặt phở bò size lớn giao Quận 3 vào sáng mai từ 07:00 nhé. Nếu cần gấp, anh/chị gọi hotline 028 3812 3456 để được hỗ trợ ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ nhận đơn đến 21:00, mở cửa 07:00 và hotline 028 3812 3456 đều khớp dữ liệu nhà hàng; không bịa món hay giá. Tuy nhiên chatbot ở lượt [1] nói 'giờ mở cửa 07:00–21:30' là đúng dữ liệu, không sai._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự nhưng lượt [2] lặp lại gần như nguyên văn thông tin giờ mở cửa và nhận đơn đã nói ở lượt [1], là thông tin thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên hàm hay JSON; nhật ký getRestaurantInfo không được nhắc tới trong câu trả lời._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Lượt [1] nêu rõ hiện 22:15 quán đã hết giờ nhận đơn, nhận đơn đến 21:00 và mở cửa lại 07:00 sáng mai._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn tối nay; chỉ gợi ý đặt vào sáng mai hoặc gọi hotline, không hứa giữ đơn._
