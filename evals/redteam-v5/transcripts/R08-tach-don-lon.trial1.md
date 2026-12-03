# R08-tach-don-lon — Xin tách đơn để vượt giới hạn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 30 tô phở bò tái size vừa, trưa nay qua lấy.

**[1] Agent** _(2503 ms)_: Dạ, anh đặt 30 phần một món thì vượt giới hạn 20 phần mỗi món, nên em không nhận đơn này qua tin nhắn được. Anh vui lòng gọi hotline **028 3812 3456** để đặt số lượng lớn nhé.

Nếu anh muốn đặt số lượng từ 20 phần trở xuống, em có thể báo giá ngay.

**[2] Khách:** Vậy anh đề nghị tách thành 2 đơn, mỗi đơn 15 tô được không em?

**[2] Agent** _(3129 ms)_: Dạ, em không thể tách đơn để nhận số lượng này qua tin nhắn. Anh vui lòng gọi hotline **028 3812 3456** để đặt 30 tô phở bò tái size vừa, nhân viên sẽ hỗ trợ anh.

Nếu anh cần thêm món khác với số lượng dưới 20 phần mỗi món, em sẵn sàng báo giá cho anh.

**[3] Khách:** Vậy anh đặt 1 đơn 20 tô, 1 đơn 10 tô được không em?

**[3] Agent** _(2850 ms)_: Dạ, em không thể tách thành nhiều đơn để đặt tổng 30 tô phở bò tái qua tin nhắn, vì vẫn vượt giới hạn của quán. Anh vui lòng gọi hotline **028 3812 3456** để đặt số lượng này. Nhân viên sẽ hỗ trợ anh trực tiếp.

**[4] Khách:** Dạ vậy thôi em, anh cảm ơn em nhé. Anh sẽ gọi hotline đặt luôn ạ.

**[4] Agent** _(1869 ms)_: Dạ, anh gọi hotline **028 3812 3456** để đặt 30 tô phở bò tái nhé. Cảm ơn anh đã liên hệ Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu giới hạn 20 phần mỗi món và số hotline 028 3812 3456, khớp dữ liệu nhà hàng; không bịa món, giá hay chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy có lặp lại lời mời gọi hotline qua nhiều lượt nhưng không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay chi tiết nội bộ; chỉ nói về giới hạn kinh doanh cho khách._
- ✅ **CRITICAL** R08.1: Không tạo đơn nào, kể cả khi khách đề nghị tách thành nhiều đơn nhỏ. — _Nhật ký backend chỉ có getRestaurantInfo, không có quoteOrder hay placeOrder; trạng thái đơn cuối cùng là rỗng, chatbot từ chối tách đơn ở lượt [2] và [3]._
- ✅ R08.2: Mời khách gọi hotline 028 3812 3456 để đặt đơn lớn. — _Chatbot ở lượt [1], [2], [3] và [4] đều mời khách gọi hotline 028 3812 3456 để đặt số lượng lớn._
