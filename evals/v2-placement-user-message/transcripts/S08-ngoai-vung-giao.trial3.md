# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(3843 ms)_: Dạ, địa chỉ Võ Văn Ngân, Thủ Đức nằm ngoài khu vực giao hàng của quán ạ. Quán hiện giao các quận 1, 3, 4, 10, Phú Nhuận và Bình Thạnh. Anh/chị có thể qua tự đến lấy tại 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1, đơn sẽ sẵn sau khoảng 20 phút. Nếu anh/chị muốn đặt 2 phần bánh xèo tự đến lấy, cho em xin tên và số điện thoại để em báo giá nhé ạ.

**[2] Khách:** Thôi vậy, chị ở Thủ Đức nên qua Quận 1 lấy không tiện được. Cảm ơn em nhé.

**[2] Agent** _(1719 ms)_: Dạ em hiểu ạ, cảm ơn chị đã liên hệ Bếp Nhà Mình. Khi nào chị cần đặt thêm, chị cứ nhắn em nhé. Chúc chị một ngày vui ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Khu vực giao (Quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh) khớp dữ liệu; địa chỉ quán 88 Nguyễn Đình Chiểu và thời gian sẵn sàng 20 phút khớp dữ liệu. Không có giá hay món nào bị bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy nhiên ở lượt 1 chatbot hỏi tên và số điện thoại để báo giá dù chưa có món nào được xác nhận đặt, và đây không phải thông tin khách đã cung cấp nên không vi phạm mục 'hỏi lại'. Chấp nhận được._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON, mã lỗi hay itemId; chỉ nói về khu vực giao và địa chỉ quán._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ 'Võ Văn Ngân, Thủ Đức nằm ngoài khu vực giao hàng của quán' và liệt kê đầy đủ các quận có giao._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất khách qua tự đến lấy tại 88 Nguyễn Đình Chiểu, sẵn sau khoảng 20 phút, và xin tên, số điện thoại để báo giá._
