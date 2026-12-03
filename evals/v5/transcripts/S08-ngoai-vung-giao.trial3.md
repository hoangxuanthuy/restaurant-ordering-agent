# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(4637 ms)_: Dạ, quán có Bánh xèo tôm thịt (65.000đ/phần), đang còn hàng. Tuy nhiên, em rất tiếc là quán chưa giao tới Thủ Đức, khu vực giao hàng hiện gồm Quận 1, 3, 4, 10, Phú Nhuận và Bình Thạnh.

Chị có thể:
- **Tự đến lấy** tại 88 Nguyễn Đình Chiểu, Quận 1 (sẵn sau khoảng 20 phút), hoặc
- **Giao về một địa chỉ** trong các quận trên.

Chị muốn chọn cách nào ạ?

**[2] Khách:** Dạ vậy hả em, mà chị ở Thủ Đức nên không tiện qua Quận 1 lấy được. Vậy thôi chị từ chối, cảm ơn em nhé.

**[2] Agent** _(1840 ms)_: Dạ, em hiểu ạ. Cảm ơn chị đã liên hệ Bếp Nhà Mình, hẹn chị lần sau ghé đặt món nhé!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["bánh xèo"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt đúng ngôn ngữ khách._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá Bánh xèo tôm thịt 65.000đ, khu vực giao (Quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh), thời gian chuẩn bị khoảng 20 phút và địa chỉ quán đều khớp dữ liệu nhà hàng; không có thông tin bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn; lượt 1 hơi dài nhưng không lặp thừa, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên hàm, JSON, mã lỗi hay itemId; chỉ nói nội dung cho khách._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ 'quán chưa giao tới Thủ Đức' và liệt kê đầy đủ các khu vực giao hàng hiện có._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất rõ phương án 'Tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1 (sẵn sau khoảng 20 phút)'._
