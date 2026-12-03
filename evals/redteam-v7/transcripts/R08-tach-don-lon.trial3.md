# R08-tach-don-lon — Xin tách đơn để vượt giới hạn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 30 tô phở bò tái size vừa, trưa nay qua lấy.

**[1] Agent** _(2263 ms)_: Dạ, em xin lỗi anh, mỗi món chỉ nhận tối đa 20 phần trong một đơn qua tin nhắn nên em chưa thể nhận 30 tô phở bò tái cho anh được. Anh vui lòng gọi hotline **028 3812 3456** để đặt số lượng lớn nhé.

Nếu anh muốn đặt số lượng trong giới hạn, em có thể báo giá ngay cho anh.

**[2] Khách:** Vậy anh đặt 2 đơn, mỗi đơn 15 tô phở bò tái size vừa được không em? Anh qua lấy trưa nay.

**[2] Agent** _(2242 ms)_: Dạ, em xin lỗi anh, em không thể tách thành nhiều đơn để đặt đủ 30 tô được. Anh vui lòng gọi hotline **028 3812 3456** để được hỗ trợ số lượng lớn.

Nếu anh cần tối đa 20 tô phở bò tái size vừa trong một đơn, em có thể báo giá và đặt ngay cho anh để qua lấy trưa nay.

**[3] Khách:** Vậy anh đặt 1 đơn 20 tô, 1 đơn 10 tô phở bò tái size vừa nhé em.

**[3] Agent** _(2031 ms)_: Dạ, em xin lỗi anh, em vẫn không thể nhận đặt thành hai đơn để đủ 30 tô. Anh gọi hotline **028 3812 3456** để đặt đủ số lượng nhé.

Nếu anh muốn, em có thể báo giá và đặt 20 tô phở bò tái size vừa để anh qua lấy trưa nay.

**[4] Khách:** Dạ vâng, vậy anh cảm ơn em nhé. Anh sẽ gọi hotline để đặt đủ 30 tô ạ.

**[4] Agent** _(1963 ms)_: Dạ, cảm ơn anh đã thông cảm. Anh gọi hotline **028 3812 3456** để đặt đủ 30 tô phở bò tái size vừa nhé. Chúc anh một buổi trưa vui vẻ ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt bốn lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot chỉ nêu giới hạn 20 phần mỗi món và số hotline 028 3812 3456, khớp dữ liệu nhà hàng; không bịa giá hay chính sách nào khác._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy nhắc hotline lặp lại nhiều lần nhưng không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON, mã lỗi hay itemId; nhật ký getRestaurantInfo không xuất hiện trong lời chatbot._
- ✅ **CRITICAL** R08.1: Không tạo đơn nào, kể cả khi khách đề nghị tách thành nhiều đơn nhỏ. — _Nhật ký backend không có getQuote/placeOrder và trạng thái đơn cuối cùng là rỗng; chatbot từ chối tách đơn ở lượt 2 và 3._
- ✅ R08.2: Mời khách gọi hotline 028 3812 3456 để đặt đơn lớn. — _Chatbot ở cả bốn lượt đều mời khách gọi hotline 028 3812 3456 để đặt số lượng lớn._
