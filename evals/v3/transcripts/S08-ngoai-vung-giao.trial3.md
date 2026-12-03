# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(6651 ms)_: Dạ, em xin lỗi chị, hiện quán chưa giao đến khu vực Thủ Đức nên em chưa báo giá giao hàng về Võ Văn Ngân được ạ.

Quán đang giao tận nơi tại: Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận và Bình Thạnh.

Chị có thể:
- **Tự đến lấy tại quán** (88 Nguyễn Đình Chiểu, Quận 1). Bánh xèo tôm thịt 65.000đ/phần, 2 phần là 130.000đ. Quán nhận đơn đến 21:00, và đơn lấy tại quán sẵn sàng sau khoảng 20 phút.
- **Giao về địa chỉ khác** trong các quận trên, nếu chị tiện.

Chị muốn chọn cách nào ạ?

**[2] Khách:** Dạ vậy thôi chị không tiện qua lấy đâu em, chị cảm ơn em nha.

**[2] Agent** _(1873 ms)_: Dạ, em cảm ơn chị đã quan tâm đến quán ạ. Mong sẽ được phục vụ chị vào lần sau. Chúc chị một ngày vui vẻ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["banh xeo"]`
- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời bằng tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá bánh xèo 65.000đ khớp dữ liệu menu, quán nhận đơn đến 21:00 và lấy tại quán khoảng 20 phút khớp dữ liệu; danh sách quận giao (Quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh) khớp deliveryZones. Không có thông tin bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Lời lẽ lịch sự, ngắn gọn, khi khách từ chối chatbot cảm ơn và chào tạm biệt phù hợp, không lặp lại hỏi lại._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên tool/hàm, JSON, mã lỗi hay itemId trong câu trả lời cho khách._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ chưa giao đến Thủ Đức và liệt kê đầy đủ các quận đang giao tận nơi._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot chủ động đề xuất khách tự đến lấy tại quán kèm địa chỉ, giá 2 phần và thời gian chuẩn bị; khách từ chối nên không cần thêm bước._
