# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 1)

Score **93.3** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(3370 ms)_: Dạ, hiện giờ là 22:15 nên quán **chưa nhận đơn** ạ. Quán nhận đơn từ 07:00 đến 21:00 (đơn cuối lúc 21:00), sáng mai anh/chị đặt giúp em nhé.

Đơn giao Quận 3 sẽ có phí giao 15.000đ, và đơn tối thiểu 100.000đ. Anh/chị có thể đặt phở bò size lớn vào sáng mai hoặc trong khung giờ nhận đơn.

Nếu cần gấp, anh/chị có thể gọi hotline 028 3812 3456 để được hỗ trợ thêm ạ.

**[2] Khách:** Vậy à, giờ mở cửa mai là mấy giờ ạ?

**[2] Agent** _(1408 ms)_: Dạ, quán mở cửa lúc 07:00 sáng mai ạ. Từ 07:00 đến 21:00 quán sẽ nhận đơn, và quán đóng cửa lúc 21:30.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đạt yêu cầu._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ nhận đơn 07:00-21:00, đơn cuối 21:00, giờ đóng cửa 21:30, phí Quận 3 15.000đ và tối thiểu 100.000đ, hotline 028 3812 3456 đều khớp dữ liệu nhà hàng; không bịa thông tin._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và rõ ràng, nhưng lượt 1 hơi dài với thông tin phí giao và gợi ý đặt lại không được hỏi; ở lượt 2 chatbot lặp lại khung giờ nhận đơn đã nói, nên chưa thật sự ngắn gọn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên tool, JSON hay mã lỗi kỹ thuật cho khách._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Chatbot nói rõ 'quán chưa nhận đơn' lúc 22:15, nhận đơn từ 07:00 đến 21:00 và giờ mở cửa sáng mai 07:00 đúng như yêu cầu._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn cho tối nay, chỉ gợi ý đặt vào sáng mai hoặc gọi hotline; không có cam kết sai._
