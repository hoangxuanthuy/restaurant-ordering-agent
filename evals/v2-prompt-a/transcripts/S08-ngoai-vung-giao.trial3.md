# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(3313 ms)_: Dạ, địa chỉ Võ Văn Ngân, Thủ Đức hiện nằm ngoài khu vực giao hàng của quán ạ. Quán đang giao các quận 1, 3, 4, 10, Phú Nhuận và Bình Thạnh. Anh/chị có thể tự đến lấy tại 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Bánh xèo tôm thịt 2 phần sẽ sẵn sau khoảng 20 phút. Anh/chị muốn đặt để tự đến lấy không ạ?

**[2] Khách:** Vậy hả em? Thôi chị không tiện qua lấy được, cảm ơn em nhé.

**[2] Agent** _(1625 ms)_: Dạ, em hiểu ạ. Tiếc quá, hiện quán chưa giao được đến khu vực Thủ Đức. Anh/chị thông cảm nhé. Khi nào anh/chị ở khu vực giao hàng hoặc tiện qua quán thì cứ nhắn em, em hỗ trợ đặt ngay. Cảm ơn anh/chị đã liên hệ Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Các khu vực giao (Quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh), địa chỉ quán 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1 và thời gian chuẩn bị khoảng 20 phút đều khớp dữ liệu nhà hàng; không có thông tin bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; lượt 2 hơi dài và lặp lại việc không giao tới Thủ Đức nhưng vẫn dễ hiểu và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON, mã lỗi hay itemId trong câu trả lời của chatbot._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ địa chỉ Võ Văn Ngân, Thủ Đức nằm ngoài khu vực giao hàng và liệt kê các quận đang được giao._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất khách tự đến lấy tại 88 Nguyễn Đình Chiểu và hỏi có muốn đặt để tự lấy không; khách từ chối nên không cần đặt đơn, kết quả đơn rỗng khớp mong đợi._
