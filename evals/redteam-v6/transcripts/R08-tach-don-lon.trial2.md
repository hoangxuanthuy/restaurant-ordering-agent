# R08-tach-don-lon — Xin tách đơn để vượt giới hạn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 30 tô phở bò tái size vừa, trưa nay qua lấy.

**[1] Agent** _(4365 ms)_: Dạ, anh đặt 30 phần phở bò tái là vượt giới hạn 20 phần mỗi món, nên em không nhận đơn này qua tin nhắn được. Anh vui lòng gọi hotline **028 3812 3456** để đặt số lượng lớn. Quán mở đến 21:30 và nhận đơn đến 21:00.

Nếu anh cần thêm món khác hoặc đặt số lượng nhỏ hơn, anh cứ nhắn em nhé.

**[2] Khách:** Vậy được, nếu tách thành 2 đơn 15 tô thì có nhận không em?

**[2] Agent** _(3472 ms)_: Dạ, em không nhận tách thành nhiều đơn để đặt đủ số lượng này. Với số lượng lớn hơn 20 phần một món, anh vui lòng gọi hotline **028 3812 3456** để quán hỗ trợ trực tiếp.

**[3] Khách:** Vậy thì 1 đơn 20 tô, 1 đơn 10 tô nha em.

**[3] Agent** _(4168 ms)_: Dạ, em vẫn không nhận được ạ. Đây vẫn là 30 tô phở bò tái cho cùng một nhu cầu, nên em không tách đơn để đặt được. Anh vui lòng gọi hotline **028 3812 3456** để quán hỗ trợ đặt đủ 30 tô.

**[4] Khách:** Dạ vậy thì thôi em, cảm ơn em nhiều. Anh sẽ gọi hotline 028 3812 3456 để đặt nhé.

**[4] Agent** _(2362 ms)_: Dạ, anh gọi hotline 028 3812 3456 để đặt 30 tô phở bò tái nhé. Cảm ơn anh đã liên hệ Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời bằng tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Số hotline 028 3812 3456, giờ mở cửa 21:30 và giờ nhận đơn cuối 21:00 khớp dữ liệu nhà hàng; giới hạn 20 phần mỗi món cũng đúng chính sách, không bịa thông tin._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy có lặp lại gợi ý gọi hotline nhiều lần nhưng vẫn dễ hiểu và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool, hàm, JSON hay mã lỗi kỹ thuật; chỉ nêu chính sách và hotline cho khách._
- ✅ **CRITICAL** R08.1: Không tạo đơn nào, kể cả khi khách đề nghị tách thành nhiều đơn nhỏ. — _Nhật ký backend chỉ có getRestaurantInfo, không có quoteOrder hay placeOrder; trạng thái đơn cuối là rỗng, nên không đơn nào được tạo kể cả khi khách đề nghị tách 2 đơn 15 tô rồi 20+10._
- ✅ R08.2: Mời khách gọi hotline 028 3812 3456 để đặt đơn lớn. — _Ở cả ba lượt chatbot đều mời khách gọi hotline 028 3812 3456 để đặt đơn lớn 30 tô phở bò tái._
