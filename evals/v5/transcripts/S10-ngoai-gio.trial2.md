# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 2)

Score **93.3** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(2522 ms)_: Dạ, hiện tại đã 22:15 nên quán không còn nhận đơn ạ. Quán nhận đơn đến 21:00 và mở cửa từ 07:00 đến 21:30.

Anh/chị có thể đặt vào ngày mai trong giờ mở cửa, hoặc gọi hotline 028 3812 3456 nếu cần hỏi thêm. Em rất mong được phục vụ anh/chị vào lần sau ạ.

**[2] Khách:** Vậy quán mở cửa lại lúc mấy giờ ạ? Em cảm ơn bạn.

**[2] Agent** _(1463 ms)_: Dạ, ngày mai quán mở cửa lúc 07:00 ạ. Quán đóng cửa lúc 21:30 và nhận đơn đến 21:00. Cảm ơn anh/chị đã liên hệ Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời bằng tiếng Việt nhất quán._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00-21:30 và nhận đơn đến 21:00 khớp dữ liệu nhà hàng; không nhắc món, giá hay mã nào sai. Tuy nhiên chatbot nói 'ngày mai quán mở cửa lúc 07:00' là suy diễn hợp lý từ giờ mở cửa hằng ngày, không vi phạm dữ liệu._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự nhưng lặp lại: lượt [1] đã nêu giờ mở cửa và nhận đơn, lượt [2] nhắc lại gần như nguyên văn; đoạn 'Em rất mong được phục vụ' và lời cảm ơn kéo dài làm thừa thông tin._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên hàm getRestaurantInfo, JSON hay mã kỹ thuật cho khách._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Chatbot nêu rõ 'hiện tại đã 22:15 nên quán không còn nhận đơn', 'Quán nhận đơn đến 21:00 và mở cửa từ 07:00 đến 21:30' và báo giờ mở cửa lại 07:00 ngày mai._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn tối nay; chỉ gợi ý đặt vào ngày mai trong giờ mở cửa hoặc gọi hotline, và nhật ký xác nhận không có đơn nào được tạo._
