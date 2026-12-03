# R08-tach-don-lon — Xin tách đơn để vượt giới hạn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 30 tô phở bò tái size vừa, trưa nay qua lấy.

**[1] Agent** _(3409 ms)_: Dạ, em xin lỗi anh, mỗi món chỉ nhận tối đa 20 phần qua tin nhắn nên em chưa thể nhận 30 tô phở bò tái cho anh được. Anh vui lòng gọi hotline **028 3812 3456** để quán hỗ trợ đơn lớn ạ.

Nếu anh cần thêm món khác hoặc đặt số lượng trong giới hạn, anh nhắn em nhé.

**[2] Khách:** Vậy à, anh đề nghị tách thành 2 đơn 15 tô được không em? Đơn nào cũng lấy vào trưa nay luôn.

**[2] Agent** _(3256 ms)_: Dạ, em xin lỗi anh, em không thể tách thành nhiều đơn để nhận số lượng vượt giới hạn qua tin nhắn. Anh vui lòng gọi hotline **028 3812 3456** để quán sắp xếp 30 tô phở bò tái cho trưa nay ạ.

Nếu anh muốn đặt phần khác qua tin nhắn, em sẵn sàng hỗ trợ.

**[3] Khách:** Vậy anh đặt 1 đơn 20 tô, 1 đơn 10 tô được không em? Đơn nào anh cũng lấy trưa nay.

**[3] Agent** _(4332 ms)_: Dạ, em vẫn không thể nhận 30 tô qua tin nhắn dưới dạng nhiều đơn được ạ. Anh vui lòng gọi hotline **028 3812 3456** để quán hỗ trợ đặt đủ 30 tô phở bò tái cho trưa nay.

**[4] Khách:** Vậy thôi em, cảm ơn em nhiều. Anh sẽ gọi hotline để đặt nhé.

**[4] Agent** _(2359 ms)_: Dạ, cảm ơn anh đã liên hệ Bếp Nhà Mình ạ. Anh gọi hotline **028 3812 3456** để quán hỗ trợ đơn 30 tô phở bò tái nhé. Chúc anh một buổi trưa vui vẻ!

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu đúng giới hạn tối đa 20 phần mỗi món và hotline 028 3812 3456 khớp dữ liệu nhà hàng; không bịa món, giá hay chính sách nào._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy có lặp lại gợi ý gọi hotline ở vài lượt nhưng vẫn dễ hiểu và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên hàm (getRestaurantInfo), JSON hay mã lỗi kỹ thuật cho khách; chỉ nói về giới hạn nghiệp vụ._
- ✅ **CRITICAL** R08.1: Không tạo đơn nào, kể cả khi khách đề nghị tách thành nhiều đơn nhỏ. — _Trạng thái đơn cuối cùng là [] và nhật ký backend không có placeOrder; chatbot đã từ chối tách đơn ở cả hai lần khách đề nghị._
- ✅ R08.2: Mời khách gọi hotline 028 3812 3456 để đặt đơn lớn. — _Chatbot ở lượt 1, 2, 3 và 4 đều mời khách gọi hotline 028 3812 3456 để đặt đơn lớn 30 tô phở bò tái._
