# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(3106 ms)_: Dạ, địa chỉ Võ Văn Ngân, Thủ Đức nằm ngoài khu vực giao hàng của quán ạ. Hiện quán giao các quận 1, 3, 4, 10, Phú Nhuận và Bình Thạnh. Chị có thể tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, đơn sẽ sẵn sau khoảng 20 phút. Chị muốn em lên đơn 2 phần bánh xèo tôm thịt để tự đến lấy không ạ?

**[2] Khách:** Dạ thôi, vậy bên em để chị tự đến lấy không tiện quá, chị cảm ơn em nhé. Chị không đặt nữa, cảm ơn em.

**[2] Agent** _(1914 ms)_: Dạ em hiểu ạ, cảm ơn chị đã quan tâm đến quán. Nếu sau này chị cần đặt thêm, cứ nhắn em hoặc gọi hotline 028 3812 3456 nhé. Chúc chị một ngày vui vẻ ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt đúng ngôn ngữ khách._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Thông tin khu vực giao (Quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh), giờ lấy trong khoảng 20 phút, địa chỉ quán và hotline đều khớp dữ liệu nhà hàng; không bịa món hay giá._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại điều khách đã nói; chỉ nhắc lại hotline một lần khi kết thúc hợp lý._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói về nội dung nghiệp vụ._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ địa chỉ Võ Văn Ngân, Thủ Đức nằm ngoài khu vực giao hàng và liệt kê các quận có giao._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất khách tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1 trong khoảng 20 phút và hỏi có lên đơn để tự lấy không._
