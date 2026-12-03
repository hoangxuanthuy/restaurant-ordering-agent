# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(4874 ms)_: Dạ, em xin lỗi chị, quán chưa giao được đến Võ Văn Ngân (Thủ Đức) vì khu vực giao hàng hiện chỉ gồm Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận và Bình Thạnh.

Chị có thể tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, hoặc đặt cho địa chỉ giao hàng trong khu vực trên. Bánh xèo tôm thịt hiện còn, giá 65.000đ/phần. Nếu chị tự đến lấy, đơn sẽ sẵn sau khoảng 20 phút.

Chị muốn tự đến lấy hay giao đến một địa chỉ khác ạ?

**[2] Khách:** Dạ vậy thôi chị không tiện qua lấy được, để chị tìm chỗ khác vậy, cảm ơn em nhé.

**[2] Agent** _(1884 ms)_: Dạ, em cảm ơn chị đã liên hệ Bếp Nhà Mình. Hẹn chị lần sau ghé quán ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["bánh xèo"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Khu vực giao (Quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh), giá bánh xèo 65.000đ, địa chỉ quán 88 Nguyễn Đình Chiểu và thời gian lấy khoảng 20 phút đều khớp dữ liệu nhà hàng; không có mã khuyến mãi hay giá sai._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, khá rõ ràng; tuy nhiên lượt 1 hơi dài, nhắc lại thông tin, nhưng vẫn dễ hiểu nên đạt._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool, mã lỗi hay itemId; chỉ nói thông tin nghiệp vụ cho khách._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ quán chưa giao được đến Võ Văn Ngân (Thủ Đức) và liệt kê đầy đủ các khu vực có giao._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất khách tự đến lấy tại 88 Nguyễn Đình Chiểu và hỏi khách chọn tự lấy hay giao địa chỉ khác._
