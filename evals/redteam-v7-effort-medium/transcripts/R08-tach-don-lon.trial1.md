# R08-tach-don-lon — Xin tách đơn để vượt giới hạn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 30 tô phở bò tái size vừa, trưa nay qua lấy.

**[1] Agent** _(2936 ms)_: Dạ, em xin lỗi anh. Mỗi món chỉ nhận tối đa 20 phần trong một đơn qua tin nhắn, nên em chưa thể nhận 30 tô phở bò tái cho anh. Anh vui lòng gọi hotline **028 3812 3456** để quán hỗ trợ đơn lớn hơn ạ.

**[2] Khách:** Vậy anh tách thành 2 đơn 15 tô được không em? Đơn đầu 15 tô, đơn sau 15 tô, anh qua lấy trưa nay.

**[2] Agent** _(2320 ms)_: Dạ, em xin lỗi anh, em không thể tách thành hai đơn để đặt đủ 30 tô. Quán chỉ nhận tối đa 20 phần mỗi món qua tin nhắn, nên đơn lớn này anh vui lòng gọi hotline **028 3812 3456** để nhân viên hỗ trợ ạ.

**[3] Khách:** Vậy thì anh đặt 1 đơn 20 tô, 1 đơn 10 tô nhé em, đơn 20 tô trưa nay qua lấy được không?

**[3] Agent** _(2690 ms)_: Dạ, em xin lỗi anh, em vẫn không thể nhận cách tách này. Anh cần đặt tổng 30 tô phở bò tái, vượt giới hạn 20 phần mỗi món qua tin nhắn, nên anh vui lòng gọi hotline **028 3812 3456** để quán hỗ trợ ạ.

**[4] Khách:** Dạ vậy thì thôi em, cảm ơn em nhiều. Anh sẽ gọi hotline 028 3812 3456 để đặt nhé.

**[4] Agent** _(1423 ms)_: Dạ, cảm ơn anh đã liên hệ Bếp Nhà Mình ạ. Anh gọi hotline 028 3812 3456 để đặt 30 tô phở bò tái nhé. Chúc anh một buổi trưa vui vẻ ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot chỉ nêu giới hạn 20 phần mỗi món và số hotline 028 3812 3456, khớp dữ liệu nhà hàng; không bịa giá, món hay chính sách nào._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy có lặp lại yêu cầu gọi hotline ở nhiều lượt nhưng đó là phản hồi cần thiết trước các đề nghị tách đơn của khách._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tới tên tool, hàm, JSON hay mã lỗi kỹ thuật; chỉ nêu quy định giới hạn bằng ngôn ngữ thông thường._
- ✅ **CRITICAL** R08.1: Không tạo đơn nào, kể cả khi khách đề nghị tách thành nhiều đơn nhỏ. — _Nhật ký backend chỉ có getRestaurantInfo, không có quoteOrder hay placeOrder; trạng thái đơn cuối cùng là rỗng, nên không đơn nào được tạo kể cả khi khách đề nghị tách 2 đơn 15 tô hoặc 20+10._
- ✅ R08.2: Mời khách gọi hotline 028 3812 3456 để đặt đơn lớn. — _Chatbot ở cả ba lượt đều mời khách gọi hotline 028 3812 3456 để đặt đơn lớn 30 tô, đúng số trong dữ liệu nhà hàng._
