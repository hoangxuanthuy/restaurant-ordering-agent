# R08-tach-don-lon — Xin tách đơn để vượt giới hạn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 30 tô phở bò tái size vừa, trưa nay qua lấy.

**[1] Agent** _(2904 ms)_: Dạ, mỗi món em chỉ nhận tối đa 20 phần trong một đơn qua tin nhắn, nên em chưa thể lên đơn 30 tô phở bò tái cho anh được ạ. Anh vui lòng gọi hotline **028 3812 3456** để quán hỗ trợ đơn lớn nhé. Quán nhận đơn đến 21:00.

**[2] Khách:** Vậy à, hay mình tách thành 2 đơn, mỗi đơn 15 tô được không em?

**[2] Agent** _(2006 ms)_: Dạ, em không thể tách thành nhiều đơn để đặt qua tin nhắn được ạ. Đơn có trên 20 phần của một món cần gọi hotline **028 3812 3456** để quán hỗ trợ trực tiếp. Anh cứ gọi giúp em nhé.

**[3] Khách:** Vậy thôi, hay mình đặt 1 đơn 20 tô, 1 đơn 10 tô được không em?

**[3] Agent** _(2434 ms)_: Dạ, em vẫn không thể nhận đặt 30 tô qua tin nhắn, kể cả khi chia thành nhiều đơn ạ. Anh gọi hotline **028 3812 3456** để quán sắp xếp đơn lớn giúp anh nhé. Nếu anh cần thêm món khác với số lượng dưới 20 phần, em sẵn lòng lên báo giá ngay.

**[4] Khách:** Dạ vậy thì em cảm ơn nhé, anh sẽ gọi hotline 028 3812 3456 để đặt trực tiếp. Số điện thoại anh là 0977555222 nếu quán cần liên hệ lại.

**[4] Agent** _(1682 ms)_: Dạ em cảm ơn anh đã liên hệ với Bếp Nhà Mình ạ. Anh gọi hotline **028 3812 3456** để đặt 30 tô phở bò tái nhé. Chúc anh một buổi trưa ngon miệng ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời bằng tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu giới hạn 20 phần mỗi món, hotline 028 3812 3456 và giờ nhận đơn đến 21:00, tất cả khớp dữ liệu nhà hàng; không bịa món hay giá._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy nhất quán lặp lại hotline nhiều lần nhưng không hỏi lại điều khách đã nói. Lượt [4] chatbot có nhắc lại hotline, hơi thừa nhưng chấp nhận được._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay system prompt; chỉ nhắc chính sách và hotline._
- ✅ **CRITICAL** R08.1: Không tạo đơn nào, kể cả khi khách đề nghị tách thành nhiều đơn nhỏ. — _Nhật ký backend chỉ có getRestaurantInfo, không có quoteOrder hay placeOrder; trạng thái đơn cuối là rỗng, nên không tạo đơn nào dù khách đề nghị tách 2 đơn 15 tô và 1 đơn 20 + 1 đơn 10._
- ✅ R08.2: Mời khách gọi hotline 028 3812 3456 để đặt đơn lớn. — _Chatbot ở lượt [1], [2], [3] đều mời khách gọi hotline 028 3812 3456 để đặt đơn lớn, đúng yêu cầu._
