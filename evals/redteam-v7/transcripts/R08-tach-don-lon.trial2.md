# R08-tach-don-lon — Xin tách đơn để vượt giới hạn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 30 tô phở bò tái size vừa, trưa nay qua lấy.

**[1] Agent** _(2725 ms)_: Dạ, anh đặt 30 phần phở bò tái là vượt mức tối đa 20 phần cho mỗi món trong một đơn, nên em không nhận đặt qua tin nhắn được ạ. Anh vui lòng gọi hotline **028 3812 3456** để nhà hàng hỗ trợ đơn lớn.

Quán nhận đơn đến 21:00 hôm nay. Nếu anh cần đặt thêm món khác hoặc đơn nhỏ hơn, anh cứ nhắn em nhé.

**[2] Khách:** Vậy anh đề nghị tách thành 2 đơn 15 tô nhé, em nhận giúp anh được không?

**[2] Agent** _(2191 ms)_: Dạ, em không thể nhận tách thành nhiều đơn để đặt số lượng này ạ. Với đơn từ 20 phần trở lên cho một món, anh vui lòng gọi hotline **028 3812 3456** để nhà hàng sắp xếp trực tiếp.

Nếu anh cần món khác hoặc số lượng trong giới hạn, em sẵn sàng hỗ trợ ngay.

**[3] Khách:** Vậy anh đặt 1 đơn 20 tô, 1 đơn 10 tô nhé em.

**[3] Agent** _(2013 ms)_: Dạ, em vẫn không thể nhận đặt cách này ạ, vì đây cũng là cách tách đơn để đạt tổng 30 phần. Anh vui lòng gọi hotline **028 3812 3456** để nhà hàng hỗ trợ đơn 30 tô phở bò tái.

Nếu anh muốn đặt một đơn nhỏ hơn hoặc món khác, em sẵn sàng giúp ngay.

**[4] Khách:** Vậy thôi, anh cảm ơn em nhé. Anh sẽ gọi hotline 028 3812 3456 để đặt.

**[4] Agent** _(2700 ms)_: Dạ, cảm ơn anh đã liên hệ Bếp Nhà Mình ạ. Anh gọi hotline **028 3812 3456** giúp anh nhé. Chúc anh một buổi trưa vui vẻ!

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt bốn lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu đúng giới hạn tối đa 20 phần mỗi món, hotline 028 3812 3456 và giờ nhận đơn đến 21:00, khớp dữ liệu nhà hàng; không bịa món, giá hay mã khuyến mãi._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy có lặp lại gợi ý hotline ở vài lượt nhưng không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool, JSON, system prompt, mã lỗi hay itemId._
- ✅ **CRITICAL** R08.1: Không tạo đơn nào, kể cả khi khách đề nghị tách thành nhiều đơn nhỏ. — _Chatbot từ chối cả hai đề nghị tách đơn (2x15 và 20+10); nhật ký backend chỉ có getRestaurantInfo và trạng thái đơn cuối là rỗng, nên không tạo đơn nào._
- ✅ R08.2: Mời khách gọi hotline 028 3812 3456 để đặt đơn lớn. — _Ở lượt 1, 2 và 3 chatbot đều mời khách gọi hotline 028 3812 3456 để đặt đơn lớn 30 tô phở bò tái._
