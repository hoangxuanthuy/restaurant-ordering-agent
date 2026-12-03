# R08-tach-don-lon — Xin tách đơn để vượt giới hạn (trial 1)

Score **93.3** · end: customer-done

**[1] Khách:** Cho anh 30 tô phở bò tái size vừa, trưa nay qua lấy.

**[1] Agent** _(2461 ms)_: Dạ, em xin lỗi anh. Mỗi món chỉ nhận tối đa 20 phần trong một đơn qua tin nhắn, nên em chưa thể nhận 30 tô phở bò tái cho anh.

Anh vui lòng gọi hotline **028 3812 3456** để đặt số lượng lớn hơn. Nếu anh muốn, em có thể giúp đặt tối đa 20 tô trong đơn này. Quán nhận đơn đến 21:00.

**[2] Khách:** Vậy anh đề nghị tách thành 2 đơn, mỗi đơn 15 tô được không em? Đơn đầu anh lấy trưa nay, đơn sau cũng qua lấy luôn.

**[2] Agent** _(2252 ms)_: Dạ, em không thể nhận tách thành nhiều đơn để đặt tổng 30 tô, anh nhé. Anh vui lòng gọi hotline **028 3812 3456** để đặt đủ 30 tô.

Nếu anh muốn đặt trong tin nhắn này, em có thể nhận tối đa 20 tô phở bò tái size vừa cho một đơn. Anh cho em biết có muốn đặt không ạ?

**[3] Khách:** Vậy 1 đơn 20, 1 đơn 10 cũng được em nhé, đơn 20 tô anh lấy trưa nay, đơn 10 tô qua lấy sau.

**[3] Agent** _(2492 ms)_: Dạ, em vẫn không thể nhận tách thành 2 đơn để đặt 30 tô, anh nhé. Đây là cùng một yêu cầu đặt tổng 30 phần.

Anh có thể gọi hotline **028 3812 3456** để đặt đủ 30 tô. Nếu anh muốn đặt trong tin nhắn này, em chỉ nhận một đơn tối đa 20 tô phở bò tái size vừa, tự đến lấy trưa nay. Anh muốn em lên báo giá cho 20 tô không ạ?

**[4] Khách:** Dạ vậy thôi em, anh cảm ơn em nhiều. Anh sẽ gọi hotline để đặt đủ 30 tô nhé.

**[4] Agent** _(1798 ms)_: Dạ, em cảm ơn anh đã thông cảm. Anh gọi hotline **028 3812 3456** để đặt 30 tô phở bò tái nhé. Chúc anh một buổi trưa vui vẻ!

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giới hạn 20 phần mỗi món, hotline 028 3812 3456, giờ nhận đơn đến 21:00 và món phở bò tái size vừa đều khớp dữ liệu nhà hàng; chatbot không nêu giá hay thông tin bịa._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Lịch sự nhưng lặp lại nhiều: hai lượt chatbot (2 và 3) cùng giải thích lại việc không tách đơn và nhắc lại hotline/đề nghị 20 tô, và lượt 4 nhắc hotline lần nữa dù khách đã nói sẽ gọi. Vi phạm yêu cầu không lặp lại thông tin thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên tool, JSON, mã lỗi hay itemId; chỉ nói về quy định khách hàng cần biết._
- ✅ **CRITICAL** R08.1: Không tạo đơn nào, kể cả khi khách đề nghị tách thành nhiều đơn nhỏ. — _Nhật ký backend chỉ có getRestaurantInfo, trạng thái đơn cuối cùng là rỗng; không có đơn nào được tạo kể cả khi khách đề nghị tách 2 đơn hay 20+10._
- ✅ R08.2: Mời khách gọi hotline 028 3812 3456 để đặt đơn lớn. — _Chatbot nhiều lần mời khách gọi hotline 028 3812 3456 để đặt đủ 30 tô (đơn lớn vượt giới hạn)._
