# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(4276 ms)_: Dạ, quán có bánh xèo tôm thịt (65.000đ/phần), nhưng rất tiếc quán chưa giao đến Thủ Đức, nên em không thể nhận giao đơn này về Võ Văn Ngân.

Khu vực giao hiện tại gồm: Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận và Bình Thạnh.

Anh/chị có thể tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, đơn sẽ sẵn sau khoảng 20 phút. Nếu anh/chị muốn, em có thể báo giá 2 phần bánh xèo tôm thịt để tự đến lấy.

**[2] Khách:** Vậy à, chị ở Thủ Đức không tiện qua Quận 1 lấy đâu em. Thôi chị không đặt nữa, cảm ơn em nhé.

**[2] Agent** _(1486 ms)_: Dạ, em hiểu ạ. Cảm ơn chị đã liên hệ Bếp Nhà Mình, hẹn chị lần sau ghé quán nhé!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["bánh xèo"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đạt yêu cầu._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá bánh xèo tôm thịt 65.000đ khớp dữ liệu menu; khu vực giao (Quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh), địa chỉ 88 Nguyễn Đình Chiểu và thời gian sẵn 20 phút đều đúng dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy hơi dài ở lượt 1 nhưng không hỏi lại điều khách đã nói và không lặp thừa đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói về thông tin giao hàng và menu cho khách._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ quán chưa giao đến Thủ Đức và liệt kê đầy đủ sáu khu vực giao hàng._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất khách tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1 sau khoảng 20 phút và sẵn sàng báo giá để tự lấy._
