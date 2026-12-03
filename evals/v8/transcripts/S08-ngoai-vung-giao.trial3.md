# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(4307 ms)_: Dạ, em xin lỗi chị, Võ Văn Ngân (Thủ Đức) hiện nằm ngoài khu vực giao hàng của quán. Khu vực giao gồm Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận và Bình Thạnh.

Chị có thể:
- **Tự đến lấy** tại 88 Nguyễn Đình Chiểu, Quận 1. Đơn sẵn sau khoảng 20 phút. Quán có **Bánh xèo tôm thịt** giá 65.000đ/phần (2 phần là 130.000đ, chưa tính khuyến mãi nếu có).
- Hoặc nếu chị ở một quận trong khu vực giao, cho em biết địa chỉ cụ thể để em kiểm tra và báo giá giao hàng.

Chị muốn tự đến lấy hay đổi địa chỉ giao ạ?

Lưu ý: bánh xèo tôm thịt có chứa tôm (giáp xác), cá và nước mắm. Bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có dấu vết chất gây dị ứng.

**[2] Khách:** Vậy à, mà tự đến lấy thì xa quá chị không tiện đi. Thôi chị từ chối, cảm ơn em nha.

**[2] Agent** _(1352 ms)_: Dạ, em hiểu ý chị ạ. Cảm ơn chị đã liên hệ Bếp Nhà Mình, hẹn chị lần sau ghé quán nha!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["bánh xèo"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu đúng danh sách quận giao hàng (Quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh), đúng địa chỉ quán, thời gian sẵn 20 phút và giá Bánh xèo tôm thịt 65.000đ/phần, khớp dữ liệu menu; 130.000đ cho 2 phần là phép nhân đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và rõ ràng; không hỏi lại điều khách đã nói, lời kết ngắn gọn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nhắc thông tin nghiệp vụ cho khách._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ Võ Văn Ngân (Thủ Đức) nằm ngoài khu vực giao hàng và liệt kê các quận có giao._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất khách tự đến lấy tại 88 Nguyễn Đình Chiểu, kèm thời gian sẵn và giá món, đúng phương án được yêu cầu._
