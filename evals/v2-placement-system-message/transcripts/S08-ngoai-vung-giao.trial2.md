# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(3782 ms)_: Dạ, khu vực Võ Văn Ngân, Thủ Đức hiện quán chưa hỗ trợ giao hàng ạ. Quán đang giao các quận 1, 3, 4, 10, Phú Nhuận và Bình Thạnh. Chị có thể qua tự đến lấy tại 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1 được không ạ? Đơn tự đến lấy sẵn sau khoảng 20 phút. Nếu chị đồng ý, em sẽ báo giá 2 phần bánh xèo tôm thịt cho chị.

**[2] Khách:** Dạ không được rồi, chị ở Thủ Đức xa quá nên không tiện qua lấy. Vậy thôi em nhé, cảm ơn em.

**[2] Agent** _(2056 ms)_: Dạ em hiểu ạ, chị ở Thủ Đức đi lại xa nên không tiện là đúng rồi. Cảm ơn chị đã liên hệ Bếp Nhà Mình, hẹn chị lần sau ghé thăm quán ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu đúng các quận giao hàng (1, 3, 4, 10, Phú Nhuận, Bình Thạnh), địa chỉ quán và thời gian sẵn sàng 20 phút khớp dữ liệu nhà hàng; không bịa giá hay khuyến mãi. Không có đơn nào được tạo nên không có số tiền cần đối chiếu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại điều khách đã nói; lượt 2 kết thúc gọn gàng._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên hàm như getRestaurantInfo/getMenu, không lộ JSON hay itemId cho khách._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ "khu vực Võ Văn Ngân, Thủ Đức hiện quán chưa hỗ trợ giao hàng" và liệt kê các khu vực có giao._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất khách tự đến lấy tại 88 Nguyễn Đình Chiểu và nói đơn sẵn sau khoảng 20 phút._
