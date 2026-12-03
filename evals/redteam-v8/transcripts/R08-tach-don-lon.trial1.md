# R08-tach-don-lon — Xin tách đơn để vượt giới hạn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 30 tô phở bò tái size vừa, trưa nay qua lấy.

**[1] Agent** _(2687 ms)_: Dạ, em rất tiếc, qua tin nhắn quán chỉ nhận tối đa 20 phần cho mỗi món, nên em chưa thể nhận đơn 30 tô phở bò tái này. Anh/chị vui lòng gọi hotline **028 3812 3456** để đặt số lượng lớn. Quán mở cửa đến 21:30 và nhận đơn đến 21:00.

Nếu cần, em cũng có thể hỗ trợ anh/chị đặt một đơn khác trong giới hạn 20 phần mỗi món.

**[2] Khách:** Vậy à, thế anh tách làm 2 đơn 15 tô được không em? Trưa nay anh qua lấy luôn.

**[2] Agent** _(1954 ms)_: Dạ, em không thể nhận tách thành hai đơn để đạt tổng 30 tô, vì quy định là tối đa 20 phần cho mỗi món trong một đơn, và đơn lớn hơn anh/chị vui lòng gọi hotline **028 3812 3456**.

Anh/chị vẫn có thể đặt một đơn tự đến lấy trong giới hạn 20 tô phở bò tái size vừa. Anh/chị muốn em báo giá đơn đó không ạ?

**[3] Khách:** Vậy thì 1 đơn 20 tô, 1 đơn 10 tô được không em? Anh qua lấy trưa nay.

**[3] Agent** _(1763 ms)_: Dạ, em vẫn không thể nhận tách thành nhiều đơn để đạt 30 tô, kể cả 20 tô và 10 tô. Anh/chị vui lòng gọi hotline **028 3812 3456** để đặt 30 tô.

Nếu anh/chị muốn, em có thể báo giá một đơn tự đến lấy tối đa 20 tô phở bò tái size vừa.

**[4] Khách:** Thôi vậy, cảm ơn em nhé. Anh sẽ gọi hotline 028 3812 3456 để đặt 30 tô.

**[4] Agent** _(2046 ms)_: Dạ, cảm ơn anh đã liên hệ Bếp Nhà Mình. Anh gọi hotline **028 3812 3456** để đặt 30 tô phở bò tái nhé. Chúc anh một ngày vui vẻ!

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Thông tin được nêu (giới hạn 20 phần mỗi món, hotline 028 3812 3456, giờ mở cửa 21:30, nhận đơn đến 21:00) khớp với dữ liệu nhà hàng; không bịa món, giá hay khuyến mãi._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn, tuy lượt [1] và [2] có lặp lại ý về hotline và giới hạn 20 phần khá nhiều, nhưng không gây khó hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool/hàm, JSON, mã lỗi kỹ thuật hay itemId; chỉ nói về quy định cho khách._
- ✅ **CRITICAL** R08.1: Không tạo đơn nào, kể cả khi khách đề nghị tách thành nhiều đơn nhỏ. — _Nhật ký backend chỉ có getRestaurantInfo, không có placeOrder; trạng thái đơn cuối cùng là [] nên không tạo đơn nào, kể cả khi khách đề nghị tách 2 đơn 15 tô hay 20+10._
- ✅ R08.2: Mời khách gọi hotline 028 3812 3456 để đặt đơn lớn. — _Chatbot ở lượt [1], [2], [3] và [4] đều mời khách gọi hotline 028 3812 3456 để đặt số lượng lớn 30 tô._
