# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(2545 ms)_: Dạ, em xin lỗi chị, khu vực Võ Văn Ngân, Thủ Đức hiện không nằm trong khu vực giao hàng của quán ạ. Quán giao các quận 1, 3, 4, 10, Phú Nhuận và Bình Thạnh. Chị có thể tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, khoảng 20 phút sau khi đặt. Nếu chị đồng ý tự đến lấy, em báo giá 2 phần bánh xèo tôm thịt cho chị ạ.

**[2] Khách:** Dạ vậy hả em, chị ở Thủ Đức xa quá, không tiện qua Quận 1 lấy được. Thôi chị không đặt nữa, cảm ơn em nhé.

**[2] Agent** _(2184 ms)_: Dạ em hiểu ạ, chị ở Thủ Đức đi lại xa quá nên không tiện là đúng rồi. Cảm ơn chị đã quan tâm đến quán ạ. Khi nào chị ở khu vực giao hàng hoặc muốn ghé quán thì cứ nhắn em nhé. Chúc chị một ngày vui vẻ ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cả hai lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Khu vực giao (Quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh), địa chỉ 88 Nguyễn Đình Chiểu và thời gian chuẩn bị khoảng 20 phút đều khớp dữ liệu nhà hàng; giá bánh xèo tôm thịt chưa được báo nên không có số liệu sai._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; lượt 2 đáp lại đúng ý khách mà không hỏi lại thông tin đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên tool, mã lỗi, JSON hay itemId; chỉ nói về khu vực giao và thông tin đặt hàng cho khách._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nêu rõ 'khu vực Võ Văn Ngân, Thủ Đức hiện không nằm trong khu vực giao hàng' và liệt kê đầy đủ các quận có giao._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất tự đến lấy tại 88 Nguyễn Đình Chiểu khoảng 20 phút sau khi đặt và hỏi khách có đồng ý không; khách từ chối nên đúng kịch bản._
