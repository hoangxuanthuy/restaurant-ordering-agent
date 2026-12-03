# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(2911 ms)_: Dạ, chị ơi, khu vực Võ Văn Ngân, Thủ Đức hiện nằm ngoài phạm vi giao hàng của quán. Quán chỉ giao tới Quận 1, 3, 4, 10, Phú Nhuận và Bình Thạnh.

Chị có thể tới lấy tại quán, địa chỉ 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Bánh xèo tôm thịt có giá 65.000đ/phần, nên 2 phần là 130.000đ, thanh toán tiền mặt khi tới lấy. Đơn lấy tại quán sẵn sàng sau khoảng 20 phút.

Hiện em chưa thể tạo đơn trực tiếp, chị vui lòng gọi hotline **028 3812 3456** để đặt. Quán nhận đơn đến 21:00 và mở cửa đến 21:30.

**[2] Khách:** Vậy hả em, mà chị ở Thủ Đức xa quá, không tiện qua quận 1 lấy được. Vậy thôi chị đành chịu, cảm ơn em nha.

**[2] Agent** _(1245 ms)_: Dạ, em hiểu ạ. Chị đi xa qua quận 1 quả thật không tiện. Cảm ơn chị đã quan tâm đến quán ạ. Nếu sau này chị ở khu vực giao hàng hoặc cần đặt món thì chị cứ nhắn em nhé. Chúc chị một ngày vui vẻ ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt nhất quán._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu đúng khu vực giao (Quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh), địa chỉ quán, giá bánh xèo 65.000đ/phần khớp menu, thanh toán tiền mặt, thời gian lấy khoảng 20 phút, giờ nhận đơn 21:00 và đóng cửa 21:30 khớp dữ liệu; không có thông tin bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; tuy nhiên lượt 1 khá dài và lặp lại thông tin giờ/hotline, nhưng không hỏi lại điều khách đã nói nên vẫn đạt._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId trong hội thoại._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ khu vực Võ Văn Ngân, Thủ Đức nằm ngoài phạm vi giao và liệt kê các quận/huyện có giao._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất khách tới lấy tại quán 88 Nguyễn Đình Chiểu và cung cấp hotline để đặt, phù hợp phương án tự đến lấy._
