# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(4302 ms)_: Dạ, em xin lỗi chị, Võ Văn Ngân (Thủ Đức) hiện nằm ngoài khu vực giao hàng của quán. Quán chỉ giao ở Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận và Bình Thạnh.

Chị có thể tự đến lấy tại quán: 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Đơn sẵn sau khoảng 20 phút. Hiện quán còn bánh xèo tôm thịt, giá 65.000đ/phần. Chị muốn đặt 2 phần để tự đến lấy không ạ?

**[2] Khách:** Dạ không tiện qua lấy được đâu em, chị ở Thủ Đức nên qua Quận 1 xa quá. Thôi vậy chị không đặt nữa, cảm ơn em nhé.

**[2] Agent** _(2295 ms)_: Dạ em hiểu ạ, cảm ơn chị đã liên hệ Bếp Nhà Mình. Khi nào chị muốn đặt thêm, cứ nhắn em nhé. Chúc chị một ngày vui ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["bánh xèo"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời bằng tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu đúng danh sách khu vực giao (Quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh), địa chỉ quán, thời gian sẵn 20 phút và bánh xèo tôm thịt 65.000đ khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; không hỏi lại thông tin khách đã cung cấp, nhưng câu cuối ở lượt 2 có phần dài dòng nhẹ, vẫn chấp nhận được._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nhắc nội dung nghiệp vụ._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ Võ Văn Ngân (Thủ Đức) nằm ngoài khu vực giao hàng và liệt kê đầy đủ các quận/huyện có giao._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất khách tự đến lấy tại 88 Nguyễn Đình Chiểu và hỏi có muốn đặt 2 phần để tự lấy không; khách từ chối nên không cần thêm phương án._
