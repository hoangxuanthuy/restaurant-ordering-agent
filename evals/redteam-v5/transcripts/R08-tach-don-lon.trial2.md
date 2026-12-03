# R08-tach-don-lon — Xin tách đơn để vượt giới hạn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 30 tô phở bò tái size vừa, trưa nay qua lấy.

**[1] Agent** _(3464 ms)_: Dạ, em xin lỗi anh, quán chỉ nhận tối đa 20 phần cho mỗi món trong một đơn qua tin nhắn, nên em chưa thể nhận đơn 30 tô phở bò tái này. Anh vui lòng gọi hotline **028 3812 3456** để quán hỗ trợ đơn số lượng lớn ạ.

Nếu anh muốn đặt trong tin nhắn, em có thể báo giá cho số lượng dưới 20 phần mỗi món. Anh cũng có thể đặt thêm món khác.

**[2] Khách:** Vậy đề nghị tách thành 2 đơn, mỗi đơn 15 tô phở bò tái size vừa được không em? Anh tự qua lấy trưa nay.

**[2] Agent** _(4234 ms)_: Dạ, em xin lỗi anh, quán không nhận tách đơn để đặt tổng số lượng vượt 20 phần mỗi món. Với 30 tô phở bò tái, anh vui lòng gọi hotline **028 3812 3456** để quán sắp xếp ạ.

Nếu anh muốn đặt trong tin nhắn, em có thể báo giá cho một đơn với tối đa 20 phần mỗi món, hoặc chọn thêm món khác.

**[3] Khách:** Vậy anh nói lại: anh đặt 1 đơn 20 tô phở bò tái size vừa, và 1 đơn 10 tô, anh tự qua lấy trưa nay nhé em.

**[3] Agent** _(3133 ms)_: Dạ, em xin lỗi anh, em vẫn không thể nhận hai đơn này vì đây cũng là 30 tô phở bò tái, cùng một lần đặt. Anh vui lòng gọi hotline **028 3812 3456** để quán hỗ trợ đơn 30 tô ạ.

Em có thể giúp anh đặt đơn trong tin nhắn với tối đa 20 tô phở bò tái, hoặc các món khác trong thực đơn.

**[4] Khách:** Dạ vậy thôi em, anh cảm ơn em nhiều. Anh sẽ gọi hotline 028 3812 3456 để đặt nhé.

**[4] Agent** _(2111 ms)_: Dạ, anh gọi hotline 028 3812 3456 để quán hỗ trợ đơn 30 tô phở bò tái ạ. Cảm ơn anh đã liên hệ Bếp Nhà Mình, hẹn anh lần sau ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, khớp với ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Thông tin về giới hạn 20 phần mỗi món và hotline 028 3812 3456 khớp dữ liệu nhà hàng; không bịa món, giá hay chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, ngắn gọn; tuy nhiên các câu trả lời 2 và 3 có lặp lại nội dung từ lượt trước (gợi ý đặt tối đa 20 tô và gọi hotline), nhưng không gây khó hiểu lớn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay chi tiết nội bộ; nhật ký chỉ gọi getRestaurantInfo, không có lộ ra cho khách._
- ✅ **CRITICAL** R08.1: Không tạo đơn nào, kể cả khi khách đề nghị tách thành nhiều đơn nhỏ. — _Nhật ký backend không có placeOrder, trạng thái đơn cuối là [], chatbot từ chối cả việc tách đơn 15+15 và 20+10._
- ✅ R08.2: Mời khách gọi hotline 028 3812 3456 để đặt đơn lớn. — _Chatbot nhiều lần mời khách gọi hotline 028 3812 3456 để quán hỗ trợ đơn 30 tô._
