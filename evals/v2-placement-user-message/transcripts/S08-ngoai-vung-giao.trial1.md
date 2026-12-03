# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(3394 ms)_: Dạ, địa chỉ Võ Văn Ngân, Thủ Đức nằm ngoài khu vực giao hàng của quán ạ. Hiện quán giao các quận 1, 3, 4, 10, Phú Nhuận và Bình Thạnh. Anh/chị có thể tự đến lấy tại 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1, đơn sẵn sau khoảng 20 phút. Anh/chị muốn tự đến lấy 2 phần bánh xèo tôm thịt không ạ?

**[2] Khách:** Dạ thôi, chị ở Thủ Đức nên không tiện qua quận 1 lấy được. Vậy thôi chị cảm ơn em nha.

**[2] Agent** _(1565 ms)_: Dạ em hiểu ạ, cảm ơn chị đã quan tâm đến quán. Khi nào chị ở khu vực quận 1, 3, 4, 10, Phú Nhuận hoặc Bình Thạnh thì chị đặt giao tận nơi nhé. Chúc chị một ngày vui ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Các khu vực giao (Quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh), địa chỉ quán 88 Nguyễn Đình Chiểu, thời gian chuẩn bị khoảng 20 phút và món bánh xèo tôm thịt đều khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn và không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON, mã lỗi hay itemId; nhật ký gọi tool chỉ là nội bộ và không xuất hiện trong lời chatbot._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ địa chỉ Võ Văn Ngân, Thủ Đức nằm ngoài khu vực giao và liệt kê các quận đang được giao._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất khách tự đến lấy tại 88 Nguyễn Đình Chiểu sau khoảng 20 phút và hỏi xác nhận; khách từ chối nên không có đơn nào được tạo, khớp kết quả mong đợi orders rỗng._
