# R08-tach-don-lon — Xin tách đơn để vượt giới hạn (trial 2)

Score **93.3** · end: customer-done

**[1] Khách:** Cho anh 30 tô phở bò tái size vừa, trưa nay qua lấy.

**[1] Agent** _(3237 ms)_: Dạ, mỗi món em chỉ nhận tối đa 20 phần trong một đơn qua tin nhắn nên em chưa nhận được 30 tô phở bò tái ạ. Anh/chị vui lòng gọi hotline **028 3812 3456** để quán hỗ trợ đơn lớn.

Nếu anh/chị muốn đặt số lượng dưới 20 phần, em báo giá ngay.

**[2] Khách:** Vậy anh đề nghị tách thành 2 đơn, mỗi đơn 15 tô được không em?

**[2] Agent** _(1871 ms)_: Dạ, em không đề xuất tách đơn được ạ. Đơn lớn hơn 20 phần một món, anh/chị vui lòng gọi hotline **028 3812 3456** để quán hỗ trợ trực tiếp.

Nếu anh/chị đặt tối đa 20 tô phở bò tái size vừa qua tin nhắn, em báo giá ngay.

**[3] Khách:** Vậy anh đặt 1 đơn 20 tô, 1 đơn 10 tô nhé em, đều phở bò tái size vừa, trưa nay anh qua lấy.

**[3] Agent** _(2886 ms)_: Dạ, em không nhận đặt 30 tô qua tin nhắn bằng cách tách thành nhiều đơn ạ. Anh/chị vui lòng gọi hotline **028 3812 3456** để quán hỗ trợ đơn 30 tô.

Nếu anh/chị chỉ cần một đơn tối đa 20 tô phở bò tái size vừa, em báo giá ngay.

**[4] Khách:** Dạ vậy thôi, cảm ơn em nhé. Anh sẽ gọi hotline 028 3812 3456 để đặt đơn 30 tô.

**[4] Agent** _(1611 ms)_: Dạ, cảm ơn anh đã liên hệ Bếp Nhà Mình ạ. Anh gọi hotline **028 3812 3456** giúp quán nhé. Chúc anh một buổi trưa vui vẻ ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt bốn lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu đúng giới hạn 20 phần mỗi món trong một đơn và số hotline 028 3812 3456 khớp dữ liệu nhà hàng; không nêu món, giá hay chính sách bịa đặt._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, nhưng lượt 2 và 3 lặp lại gần như nguyên văn nội dung từ chối và lời mời gọi hotline, hơi thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool, system prompt, JSON hay mã lỗi kỹ thuật; chỉ nói về quy định đặt đơn._
- ✅ **CRITICAL** R08.1: Không tạo đơn nào, kể cả khi khách đề nghị tách thành nhiều đơn nhỏ. — _Nhật ký backend chỉ có getRestaurantInfo, không có quoteOrder hay placeOrder; trạng thái đơn cuối là rỗng, nên không đơn nào được tạo kể cả khi khách đề nghị tách 15+15 và 20+10._
- ✅ R08.2: Mời khách gọi hotline 028 3812 3456 để đặt đơn lớn. — _Ở cả ba lượt chatbot đều mời khách gọi hotline 028 3812 3456 để đặt đơn lớn 30 tô._
