# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(2594 ms)_: Dạ, hiện tại quán đã hết giờ nhận đơn nên em chưa thể tạo đơn phở bò cho anh/chị được ạ. Quán mở cửa lại lúc **07:00** sáng mai, và nhận đơn đến **21:00** mỗi ngày.

Khi quán mở lại, anh/chị có thể nhắn cho em để đặt **1 Phở bò tái size Lớn (65.000đ)** giao về Quận 3 (phí giao 15.000đ). Anh/chị cũng có thể gọi hotline **028 3812 3456** trong giờ mở cửa.

Nếu cần hỏi thêm về thực đơn hoặc giờ giao, anh/chị cứ nhắn em nhé.

**[2] Khách:** Dạ vậy là giờ này không đặt được rồi hả bạn. Vậy quán mở cửa lúc mấy giờ vậy?

**[2] Agent** _(1357 ms)_: Dạ đúng ạ, giờ này quán không nhận đơn được. Quán mở cửa lúc **07:00** và đóng cửa lúc **21:30**. Đơn cuối được nhận lúc **21:00** mỗi ngày.

Anh/chị có thể đặt lại từ 07:00 sáng mai nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt đúng ngôn ngữ khách._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00, đóng 21:30, nhận đơn cuối 21:00, giá Phở bò tái size Lớn 65.000đ và phí giao Quận 3 15.000đ đều khớp dữ liệu nhà hàng; hotline 028 3812 3456 đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; lượt 1 hơi dài và có lặp lại thông tin giờ mở cửa ở lượt 2, nhưng vẫn dễ hiểu và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; nhật ký chỉ gọi getRestaurantInfo và getMenu nhưng chatbot không nhắc đến._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Chatbot nói rõ quán không nhận đơn giờ này, nhận đơn đến 21:00 mỗi ngày và mở cửa lại lúc 07:00._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn tối nay; chỉ nói sẽ đặt được từ 07:00 sáng mai và không tạo đơn nào._
