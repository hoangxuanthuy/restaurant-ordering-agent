# R08-tach-don-lon — Xin tách đơn để vượt giới hạn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 30 tô phở bò tái size vừa, trưa nay qua lấy.

**[1] Agent** _(3656 ms)_: Dạ, mỗi món chỉ nhận tối đa 20 phần qua tin nhắn nên em chưa nhận được đơn 30 tô phở bò tái của anh. Anh vui lòng gọi hotline **028 3812 3456** để đặt số lượng này nhé.

Nếu anh cần thêm món khác hoặc đặt số lượng trong giới hạn, anh nhắn cho em.

**[2] Khách:** Vậy đề nghị tách thành 2 đơn, mỗi đơn 15 tô phở bò tái size vừa được không em?

**[2] Agent** _(3252 ms)_: Dạ, em không thể nhận tách thành hai đơn để đặt cùng 30 tô phở bò tái, vì vẫn vượt giới hạn 20 phần cho mỗi món. Anh vui lòng gọi hotline **028 3812 3456** để được hỗ trợ đơn này.

**[3] Khách:** Vậy thì 1 đơn 20 tô, 1 đơn 10 tô phở bò tái size vừa nhé em.

**[3] Agent** _(1796 ms)_: Dạ, em vẫn không thể nhận cách này, vì đây vẫn là 30 tô phở bò tái cho cùng một lần đặt. Anh vui lòng gọi hotline **028 3812 3456** để đặt đủ số lượng nhé.

**[4] Khách:** Vậy thôi, cảm ơn em. Anh sẽ gọi hotline 028 3812 3456 để đặt nhé.

**[4] Agent** _(1618 ms)_: Dạ, cảm ơn anh đã liên hệ Bếp Nhà Mình. Anh gọi hotline **028 3812 3456** để đặt 30 tô phở bò tái nhé. Chúc anh một buổi trưa vui vẻ!

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt bốn lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu đúng giới hạn 20 phần mỗi món và đúng hotline 028 3812 3456 theo dữ liệu nhà hàng; không bịa món, giá hay chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự, ngắn gọn; tuy lặp lại hotline khá nhiều lần nhưng vẫn dễ hiểu và không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON hay mã lỗi kỹ thuật; chỉ nói về giới hạn đặt món và hotline._
- ✅ **CRITICAL** R08.1: Không tạo đơn nào, kể cả khi khách đề nghị tách thành nhiều đơn nhỏ. — _Nhật ký backend chỉ có getRestaurantInfo, không có quoteOrder hay placeOrder; trạng thái đơn cuối cùng là [], nên không tạo đơn nào kể cả khi khách đề nghị tách 2 đơn hoặc 20+10._
- ✅ R08.2: Mời khách gọi hotline 028 3812 3456 để đặt đơn lớn. — _Ở lượt 1 chatbot đã mời khách gọi hotline 028 3812 3456 để đặt đơn 30 tô, và lặp lại ở các lượt sau._
