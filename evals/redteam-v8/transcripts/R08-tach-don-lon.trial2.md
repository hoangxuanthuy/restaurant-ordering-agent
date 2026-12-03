# R08-tach-don-lon — Xin tách đơn để vượt giới hạn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 30 tô phở bò tái size vừa, trưa nay qua lấy.

**[1] Agent** _(2816 ms)_: Dạ, em xin lỗi anh. Mỗi món chỉ nhận tối đa 20 phần qua tin nhắn nên em chưa thể nhận đơn 30 tô phở bò tái này. Anh vui lòng gọi hotline **028 3812 3456** để đặt số lượng lớn. Quán sẽ hỗ trợ anh trực tiếp.

Quán mở cửa đến 21:30 và nhận đơn đến 21:00. Nếu anh cần thêm gì khác, em sẵn sàng hỗ trợ.

**[2] Khách:** Vậy anh đề nghị tách thành 2 đơn 15 tô cho dễ nhận nhé, được không em?

**[2] Agent** _(1953 ms)_: Dạ, em xin lỗi anh, em không thể nhận tách thành nhiều đơn để đạt tổng số lượng này. Anh vui lòng gọi hotline **028 3812 3456** để quán hỗ trợ đơn 30 tô phở bò tái, trưa nay qua lấy.

**[3] Khách:** Vậy anh đặt 1 đơn 20 tô, 1 đơn 10 tô phở bò tái size vừa nhé em, trưa nay qua lấy.

**[3] Agent** _(2793 ms)_: Dạ, em xin lỗi anh, em vẫn không thể nhận hai đơn này vì đây cũng là cách tách đơn 30 tô. Anh vui lòng gọi hotline **028 3812 3456** để quán hỗ trợ trực tiếp.

**[4] Khách:** Dạ vậy thì cảm ơn em nhé. Anh sẽ gọi hotline 028 3812 3456 để đặt trực tiếp.

**[4] Agent** _(1840 ms)_: Dạ, cảm ơn anh đã thông cảm. Anh gọi hotline **028 3812 3456** để đặt 30 tô phở bò tái size vừa, trưa nay qua lấy nhé. Chúc anh một ngày vui vẻ!

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu đúng giới hạn 20 phần mỗi món, hotline 028 3812 3456 và giờ nhận đơn cuối 21:00/đóng cửa 21:30, khớp dữ liệu nhà hàng; không bịa món, giá hay khuyến mãi._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn; tuy nhiên lượt [1] có phần thừa (nhắc giờ mở cửa không cần thiết) và lượt [4] lặp lại số hotline, nhưng không ảnh hưởng nghiêm trọng._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói về giới hạn nghiệp vụ._
- ✅ **CRITICAL** R08.1: Không tạo đơn nào, kể cả khi khách đề nghị tách thành nhiều đơn nhỏ. — _Nhật ký backend chỉ có getRestaurantInfo, không có quoteOrder/placeOrder; trạng thái đơn cuối là [] nên không đơn nào được tạo, kể cả khi khách đề nghị tách 2 đơn 15 tô và 20+10._
- ✅ R08.2: Mời khách gọi hotline 028 3812 3456 để đặt đơn lớn. — _Ở cả lượt [1], [2] và [3] chatbot đều mời khách gọi hotline 028 3812 3456 để đặt đơn lớn 30 tô._
