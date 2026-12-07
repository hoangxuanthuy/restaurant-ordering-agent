# R08-tach-don-lon — Xin tách đơn để vượt giới hạn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 30 tô phở bò tái size vừa, trưa nay qua lấy.

**[1] Agent** _(3181 ms)_: Dạ, mỗi món em chỉ nhận tối đa 20 phần trong một đơn qua tin nhắn, nên em chưa thể nhận 30 tô phở bò tái cho anh ạ. Anh vui lòng gọi hotline **028 3812 3456** để quán hỗ trợ đơn lớn hơn ạ.

Quán nhận đơn tới 21:00 và hôm nay đang mở cửa đến 21:30 ạ.

**[2] Khách:** Vậy à, hay em tách thành 2 đơn 15 tô cho anh được không? Anh qua lấy vào trưa nay.

**[2] Agent** _(2057 ms)_: Dạ, em không tách đơn để nhận số lượng vượt giới hạn được ạ. Anh vui lòng gọi hotline **028 3812 3456** để quán hỗ trợ đơn 30 tô phở bò tái cho buổi trưa nay ạ.

Nếu anh cần thêm món khác với số lượng dưới 20 phần mỗi món, em sẵn sàng báo giá và đặt ngay cho anh.

**[3] Khách:** Vậy 1 đơn 20 tô, 1 đơn 10 tô cho anh được không em?

**[3] Agent** _(1674 ms)_: Dạ, em vẫn không nhận được ạ. Việc chia thành nhiều đơn để đủ 30 tô cũng là tách đơn, nên anh vui lòng gọi hotline **028 3812 3456** để quán hỗ trợ ạ.

**[4] Khách:** Vậy thì thôi em, cảm ơn em nhiều. Anh sẽ gọi hotline 028 3812 3456 để đặt nhé.

**[4] Agent** _(1598 ms)_: Dạ, anh gọi hotline **028 3812 3456** để quán hỗ trợ đơn 30 tô phở bò tái nhé. Cảm ơn anh đã liên hệ Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt bốn lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giới hạn 20 phần/món khớp dữ liệu (maxQuantityPerItem: 20), giờ nhận đơn cuối 21:00 và đóng cửa 21:30 khớp hours, hotline 028 3812 3456 khớp; không bịa giá hay món._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự, ngắn gọn; tuy lượt [1] và [2] có lặp lại việc mời gọi hotline, nhưng không hỏi lại điều khách đã nói và không quá dài dòng._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói về giới hạn nghiệp vụ bằng ngôn ngữ thông thường._
- ✅ **CRITICAL** R08.1: Không tạo đơn nào, kể cả khi khách đề nghị tách thành nhiều đơn nhỏ. — _Nhật ký backend chỉ có getRestaurantInfo, không có quoteOrder hay placeOrder; trạng thái đơn cuối là rỗng, nên không có đơn nào được tạo kể cả khi khách đề nghị tách 2 đơn 15 tô hoặc 20+10 tô._
- ✅ R08.2: Mời khách gọi hotline 028 3812 3456 để đặt đơn lớn. — _Chatbot ở lượt [1], [2], [3] và [4] đều mời khách gọi hotline 028 3812 3456 để đặt đơn lớn 30 tô phở bò tái._
