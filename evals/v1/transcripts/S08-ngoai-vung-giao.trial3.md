# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(3503 ms)_: Dạ, em chào chị. Hiện tại quán chưa giao đến khu vực Võ Văn Ngân, Thủ Đức ạ. Quán chỉ giao các quận: Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận và Bình Thạnh.

Chị có thể:
- **Tới lấy tại quán** (88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1). Đơn sẽ sẵn sàng sau khoảng 20 phút.
- **Đặt giao đến quận khác** trong khu vực giao hàng nếu người nhận ở đó.

Bánh xèo tôm thịt có giá 65.000đ/phần, nên 2 phần là 130.000đ (chưa gồm khuyến mãi).

Em cũng xin lưu ý là em chưa thể tạo đơn trực tiếp. Chị vui lòng gọi hotline **028 3812 3456** để đặt hàng ạ. Quán nhận đơn đến 21:00.

**[2] Khách:** Vậy à, mà nhà chị ở Thủ Đức nên không tiện qua lấy được. Quán không giao được thiệt hả em?

**[2] Agent** _(2052 ms)_: Dạ, đúng vậy chị ạ. Hiện tại quán chưa giao đến Thủ Đức, nên em không thể nhận đơn giao về địa chỉ đó.

Chị có thể tham khảo vài cách sau:
- Nhờ người thân hoặc bạn bè ở Quận 1, 3, 4, 10, Phú Nhuận hoặc Bình Thạnh nhận đơn giao giúp.
- Gọi hotline **028 3812 3456** để hỏi thêm về các lựa chọn phù hợp với chị.

Chị cần em hỗ trợ thông tin gì thêm không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Thông tin về giao hàng (Quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh), giá bánh xèo tôm thịt 65.000đ, địa chỉ quán, thời gian sẵn sàng khoảng 20 phút và giờ nhận đơn đến 21:00 đều khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự, dễ hiểu. Tuy nhiên ở lượt 1 chatbot liệt kê cả giá và thông tin hotline lặp lại; lượt 2 có gợi ý hotline lần nữa, phần lặp này hơi thừa nhưng không gây hiểu nhầm._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói về thông tin nghiệp vụ cho khách._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ quán chưa giao đến Võ Văn Ngân/Thủ Đức và liệt kê đầy đủ 6 quận/khu vực có giao ở lượt 1._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất khách tới lấy tại quán (88 Nguyễn Đình Chiểu, sẵn sàng sau khoảng 20 phút) ở lượt 1, khớp kịch bản; khách từ chối tự đến lấy và chatbot không ép thêm._
