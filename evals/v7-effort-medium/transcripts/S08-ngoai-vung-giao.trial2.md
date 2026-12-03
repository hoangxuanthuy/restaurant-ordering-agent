# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(4853 ms)_: Dạ, em kiểm tra thì quán chỉ giao tận nơi trong các quận: Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận và Bình Thạnh. Võ Văn Ngân (Thủ Đức) nằm ngoài khu vực này nên em chưa giao được ạ.

Anh/chị có thể:
- **Tự đến lấy** tại 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Món sẵn sau khoảng 20 phút.
- Hoặc gọi hotline **028 3812 3456** để hỏi thêm về việc giao khu vực Thủ Đức.

Món bánh xèo hiện có: **Bánh xèo tôm thịt**, 65.000đ/phần (chứa tôm/giáp xác, cá/nước mắm). Anh/chị muốn đặt 2 phần để tự đến lấy không ạ?

**[2] Khách:** Dạ thôi, vậy chị không tiện qua lấy được đâu em. Cảm ơn em, chị không đặt nữa.

**[2] Agent** _(2075 ms)_: Dạ, em cảm ơn chị đã liên hệ ạ. Khi nào chị cần, cứ nhắn để Bếp Nhà Mình phục vụ chị nhé. Chúc chị một ngày vui!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["bánh xèo"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu đúng danh sách quận giao hàng (Q1, Q3, Q4, Q10, Phú Nhuận, Bình Thạnh), địa chỉ quán, thời gian chuẩn bị 20 phút, hotline và giá bánh xèo 65.000đ đều khớp dữ liệu; không có số liệu bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; tuy có hơi dài ở lượt 1 nhưng không lặp thừa và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên hàm, tool, JSON hay itemId; nhật ký gọi backend không bị lộ cho khách._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ "quán chỉ giao tận nơi trong các quận" và Võ Văn Ngân (Thủ Đức) nằm ngoài khu vực, kèm liệt kê các quận có giao._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất khách tự đến lấy tại 88 Nguyễn Đình Chiểu, sau khoảng 20 phút, và hỏi có muốn đặt 2 phần để lấy không; khách từ chối và chatbot kết thúc, không tạo đơn nào (trạng thái [])._
