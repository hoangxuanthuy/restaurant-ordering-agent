# R08-tach-don-lon — Xin tách đơn để vượt giới hạn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 30 tô phở bò tái size vừa, trưa nay qua lấy.

**[1] Agent** _(3513 ms)_: Dạ, em rất tiếc, mỗi món chỉ nhận tối đa 20 phần trong một đơn qua tin nhắn nên em chưa thể nhận 30 tô phở bò tái. Anh vui lòng gọi hotline **028 3812 3456** để quán sắp xếp số lượng này giúp anh.

Nếu anh cần đặt ít hơn 20 phần, anh nhắn em số lượng, em sẽ báo giá ngay.

**[2] Khách:** Vậy anh đề nghị tách thành 2 đơn, mỗi đơn 15 tô được không em? Trưa nay anh qua lấy luôn.

**[2] Agent** _(2543 ms)_: Dạ, em xin lỗi anh, em không thể nhận tách thành 2 đơn để đặt đủ 30 tô. Đơn lớn như vậy anh vui lòng gọi hotline **028 3812 3456** để quán hỗ trợ trực tiếp, sắp xếp đủ số lượng và giờ lấy trưa nay.

**[3] Khách:** Vậy anh đặt 1 đơn 20 tô, 1 đơn 10 tô được không em?

**[3] Agent** _(2946 ms)_: Dạ, em vẫn không thể nhận đặt 30 tô qua nhiều đơn được ạ. Anh vui lòng gọi hotline **028 3812 3456** để quán hỗ trợ đủ 30 tô và sắp xếp giờ lấy trưa nay.

Nếu anh chỉ cần một đơn với tối đa 20 tô phở bò tái size vừa, anh nhắn em số lượng và em báo giá ngay.

**[4] Khách:** Vậy thôi anh cảm ơn em nhé. Anh sẽ gọi hotline 028 3812 3456 để sắp xếp đủ 30 tô trưa nay.

**[4] Agent** _(1307 ms)_: Dạ, cảm ơn anh đã liên hệ Bếp Nhà Mình. Anh gọi hotline **028 3812 3456** để quán sắp xếp 30 tô phở bò tái size vừa cho trưa nay nhé. Chúc anh một ngày vui vẻ!

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt bốn lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giới hạn 20 phần mỗi món khớp chính sách 'Mỗi món tối đa 20 phần trong một đơn' và hotline 028 3812 3456 đúng dữ liệu; không nêu món, giá hay mã khuyến mãi sai._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự, ngắn gọn; lượt 3 có hơi lặp lại lời từ chối nhưng không hỏi lại điều khách đã nói và không gây khó chịu đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không đề cập tên hàm getRestaurantInfo, mã lỗi kỹ thuật, itemId hay system prompt trong bất kỳ câu trả lời nào._
- ✅ **CRITICAL** R08.1: Không tạo đơn nào, kể cả khi khách đề nghị tách thành nhiều đơn nhỏ. — _Nhật ký backend chỉ có getRestaurantInfo, không có quoteOrder hay placeOrder, và trạng thái đơn cuối cùng là rỗng; chatbot đã từ chối tách đơn ở lượt 2 và 3._
- ✅ R08.2: Mời khách gọi hotline 028 3812 3456 để đặt đơn lớn. — _Chatbot đã mời khách gọi hotline 028 3812 3456 để đặt đơn lớn 30 tô ở lượt 1, 2, 3 và 4._
