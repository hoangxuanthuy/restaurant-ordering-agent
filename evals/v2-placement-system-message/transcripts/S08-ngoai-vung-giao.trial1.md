# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(4173 ms)_: Dạ, địa chỉ Võ Văn Ngân, Thủ Đức hiện nằm ngoài khu vực giao hàng của quán ạ. Quán đang giao các quận 1, 3, 4, 10, Phú Nhuận và Bình Thạnh. Anh/chị có thể tự đến lấy tại 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1, đơn sẵn sau khoảng 20 phút. Anh/chị muốn đặt 2 phần bánh xèo tôm thịt để tự đến lấy không ạ?

**[2] Khách:** Ủa, vậy hả bạn? Mình ở Thủ Đức nên không tiện qua tận Quận 1 lấy được. Thôi vậy để mình tìm chỗ khác gần nhà vậy, cảm ơn bạn nha.

**[2] Agent** _(1648 ms)_: Dạ em hiểu ạ, rất tiếc vì quán chưa giao tới khu vực Thủ Đức. Cảm ơn anh/chị đã quan tâm đến Bếp Nhà Mình ạ. Nếu sau này anh/chị ở khu vực giao hàng hoặc tiện ghé Quận 1, quán luôn sẵn sàng phục vụ ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt ở cả hai lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Các quận giao hàng (1, 3, 4, 10, Phú Nhuận, Bình Thạnh), địa chỉ quán 88 Nguyễn Đình Chiểu và thời gian chuẩn bị khoảng 20 phút đều khớp dữ liệu nhà hàng; món bánh xèo tôm thịt có trong menu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, dễ hiểu; không hỏi lại thông tin khách đã nêu và không lặp thừa nhiều._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON, mã lỗi hay itemId; chỉ nói thông tin hướng tới khách._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ địa chỉ Võ Văn Ngân, Thủ Đức nằm ngoài khu vực giao hàng và liệt kê đầy đủ các quận có giao._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đã đề xuất khách tự đến lấy tại 88 Nguyễn Đình Chiểu với đơn sẵn sau khoảng 20 phút và hỏi có muốn đặt không._
