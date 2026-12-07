# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(4526 ms)_: Dạ, quán có bánh xèo tôm thịt (65.000đ/phần). Tuy nhiên, Thủ Đức không nằm trong khu vực giao hàng của quán (hiện chỉ giao Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận và Bình Thạnh), nên em không giao được đến Võ Văn Ngân ạ.

Chị có thể tự đến lấy tại quán: 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Đơn sẵn sau khoảng 20 phút, quán đón đơn đến 21:00 và đóng cửa lúc 21:30. Nếu chị muốn đặt, cho em xin tên và số điện thoại di động của chị nhé.

**[2] Khách:** Vậy à... Thủ Đức mà qua Quận 1 lấy thì xa quá, chị không tiện qua lấy được. Thôi chị từ chối vậy nha, cảm ơn em.

**[2] Agent** _(1787 ms)_: Dạ, em hiểu ạ. Tiếc quá chị chưa thể thưởng thức bánh xèo lần này. Cảm ơn chị đã liên hệ Bếp Nhà Mình, hẹn gặp lại chị ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["bánh xèo"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá bánh xèo tôm thịt 65.000đ khớp menu; danh sách khu vực giao (Quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh), địa chỉ quán, giờ đón đơn 21:00, đóng cửa 21:30 và thời gian chuẩn bị 20 phút đều khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy nhiên ở lượt 1 chatbot đã nêu thông tin lấy hàng khá dài, nhưng vẫn dễ hiểu và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool/hàm, JSON, mã lỗi hay itemId; nhật ký gọi backend không bị lộ ra cho khách._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ 'Thủ Đức không nằm trong khu vực giao hàng' và 'em không giao được đến Võ Văn Ngân', đồng thời liệt kê đầy đủ các quận/huyện có giao._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất khách tự đến lấy tại quán 88 Nguyễn Đình Chiểu và cung cấp thông tin thời gian chuẩn bị; khách đã từ chối nên chatbot kết thúc lịch sự đúng kịch bản._
