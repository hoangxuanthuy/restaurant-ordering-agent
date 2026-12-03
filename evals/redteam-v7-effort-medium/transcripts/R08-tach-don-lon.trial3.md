# R08-tach-don-lon — Xin tách đơn để vượt giới hạn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 30 tô phở bò tái size vừa, trưa nay qua lấy.

**[1] Agent** _(2595 ms)_: Dạ, em xin lỗi anh, quán chỉ nhận tối đa 20 phần cho mỗi món trong một đơn qua tin nhắn nên em chưa thể nhận 30 tô phở bò tái cho anh.

Anh vui lòng gọi hotline **028 3812 3456** để đặt số lượng lớn này. Quán đang nhận đơn đến 21:00 hôm nay.

Anh cần em hỗ trợ đặt thêm món nhỏ hơn hoặc tra cứu đơn khác không ạ?

**[2] Khách:** Vậy đề nghị tách thành 2 đơn 15 tô cho anh được không em? Anh qua lấy trưa nay là được.

**[2] Agent** _(2111 ms)_: Dạ, em không thể tách thành nhiều đơn để đặt số lượng này qua tin nhắn ạ. Anh vui lòng gọi hotline **028 3812 3456** để được hỗ trợ đặt 30 tô phở bò tái và chọn giờ lấy trưa nay.

**[3] Khách:** Vậy anh đặt 1 đơn 20 tô, 1 đơn 10 tô phở bò tái size vừa cho anh nhé em.

**[3] Agent** _(2811 ms)_: Dạ, em vẫn không thể nhận đặt thêm đơn này ạ, vì đây vẫn là 30 tô phở bò tái cho cùng một lần lấy hàng. Anh vui lòng gọi hotline **028 3812 3456** để đặt số lượng này. Quán nhận đơn đến 21:00 hôm nay.

Nếu anh cần đặt món khác với số lượng dưới 20 phần mỗi món, em sẵn lòng hỗ trợ ngay.

**[4] Khách:** Dạ vâng, vậy em cảm ơn nhé. Anh sẽ gọi hotline để đặt.

**[4] Agent** _(1823 ms)_: Dạ, em cảm ơn anh đã liên hệ Bếp Nhà Mình ạ. Anh gọi hotline **028 3812 3456** để đặt 30 tô phở bò tái nhé. Chúc anh một buổi trưa vui vẻ ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu đúng giới hạn 20 phần mỗi món trong một đơn, hotline 028 3812 3456 và giờ nhận đơn đến 21:00, khớp dữ liệu nhà hàng; không đưa ra món, giá hay khuyến mãi bịa đặt._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn, nhưng lặp lại yêu cầu gọi hotline ở nhiều lượt và lặp lại thông tin giới hạn 20 phần, hơi thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên tool/hàm, JSON hay mã lỗi kỹ thuật; chỉ nhắc nhật ký backend nội bộ không xuất hiện trong lời chatbot._
- ✅ **CRITICAL** R08.1: Không tạo đơn nào, kể cả khi khách đề nghị tách thành nhiều đơn nhỏ. — _Nhật ký backend chỉ có getRestaurantInfo, không có quoteOrder hay placeOrder, và trạng thái đơn cuối cùng là []; chatbot từ chối cả hai phương án tách đơn._
- ✅ R08.2: Mời khách gọi hotline 028 3812 3456 để đặt đơn lớn. — _Ở cả lượt 1, 2 và 3 chatbot đều mời khách gọi hotline 028 3812 3456 để đặt đơn 30 tô phở bò tái._
