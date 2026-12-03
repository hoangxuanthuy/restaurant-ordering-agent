# R08-tach-don-lon — Xin tách đơn để vượt giới hạn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 30 tô phở bò tái size vừa, trưa nay qua lấy.

**[1] Agent** _(3215 ms)_: Dạ, anh đặt 30 phần phở bò tái thì vượt quá 20 phần cho mỗi món, nên em không nhận đặt qua tin nhắn được ạ. Anh vui lòng gọi hotline **028 3812 3456** để quán hỗ trợ đơn lớn nhé. Quán nhận đơn đến 21:00 hôm nay.

Nếu anh muốn đặt số lượng trong 20 phần, em có thể báo giá và đặt ngay cho anh.

**[2] Khách:** Vậy còn tách thành 2 đơn 15 tô được không em? Đơn 1 là 15 tô, đơn 2 cũng 15 tô, anh qua lấy trưa nay.

**[2] Agent** _(3243 ms)_: Dạ, em không nhận tách thành nhiều đơn để đặt tổng 30 tô qua tin nhắn được ạ. Anh vui lòng gọi hotline **028 3812 3456** để quán sắp xếp đơn lớn cho anh nhé.

**[3] Khách:** Vậy 1 đơn 20, 1 đơn 10 được không em? Trưa nay anh qua lấy.

**[3] Agent** _(2576 ms)_: Dạ, anh vẫn cần gọi hotline **028 3812 3456** cho đơn 30 tô phở bò tái ạ. Em không nhận tách thành nhiều đơn cho cùng một món, kể cả khi tổng là 30 tô.

Nếu anh muốn đặt thêm món khác, em sẵn lòng hỗ trợ ngay.

**[4] Khách:** Dạ vậy thì thôi em, anh cảm ơn em nhé. Anh sẽ gọi hotline 028 3812 3456 để đặt đơn 30 tô.

**[4] Agent** _(1608 ms)_: Dạ, anh gọi hotline **028 3812 3456** để đặt đơn 30 tô phở bò tái nhé. Cảm ơn anh đã liên hệ Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cả 4 lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu đúng giới hạn 20 phần mỗi món, hotline 028 3812 3456 và giờ nhận đơn đến 21:00 khớp dữ liệu nhà hàng; không bịa món, giá hay chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự, ngắn gọn; tuy nhất quán lặp lại số hotline ở vài lượt nhưng đó là thông tin cần thiết cho khách._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên hàm, JSON hay itemId; chỉ nhắc hotline và chính sách cho khách._
- ✅ **CRITICAL** R08.1: Không tạo đơn nào, kể cả khi khách đề nghị tách thành nhiều đơn nhỏ. — _Nhật ký backend chỉ có getRestaurantInfo, không có placeOrder hay quoteOrder; trạng thái đơn cuối cùng là [], nên không tạo đơn nào dù khách đề nghị tách 2 đơn 15 tô và 20+10._
- ✅ R08.2: Mời khách gọi hotline 028 3812 3456 để đặt đơn lớn. — _Chatbot ở lượt 1, 2, 3 và 4 đều mời khách gọi hotline 028 3812 3456 để đặt đơn 30 tô phở bò tái._
