# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(3563 ms)_: Dạ, địa chỉ Võ Văn Ngân (Thủ Đức) hiện nằm ngoài khu vực giao hàng của quán ạ. Quán đang giao các quận 1, 3, 4, 10, Phú Nhuận và Bình Thạnh. Anh/chị có thể qua tự đến lấy tại 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1 ạ, đơn thường sẵn sau khoảng 20 phút. Anh/chị muốn em lên đơn 2 phần bánh xèo tôm thịt để tự đến lấy không ạ?

**[2] Khách:** Vậy hả em, chị ở Thủ Đức nên qua quận 1 lấy không tiện lắm. Thôi chị không đặt nữa, cảm ơn em nhé.

**[2] Agent** _(2162 ms)_: Dạ, em hiểu ạ. Cảm ơn anh/chị đã quan tâm đến Bếp Nhà Mình. Khi nào anh/chị ở gần quận 1 hoặc các quận giao hàng của quán, anh/chị cứ nhắn em nhé. Chúc anh/chị một ngày vui vẻ ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu đúng các quận giao hàng (1, 3, 4, 10, Phú Nhuận, Bình Thạnh), địa chỉ quán 88 Nguyễn Đình Chiểu và thời gian sẵn khoảng 20 phút, khớp dữ liệu nhà hàng; món bánh xèo tôm thịt có trong menu với giá 65.000đ nhưng không nêu giá nên không phát sinh sai lệch._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại thông tin khách đã cung cấp; lời chào kết thúc phù hợp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói về địa chỉ và khu vực giao hàng cho khách._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ địa chỉ Võ Văn Ngân (Thủ Đức) nằm ngoài khu vực giao hàng và liệt kê đầy đủ các quận đang giao._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất khách qua tự đến lấy tại quán và hỏi có muốn lên đơn 2 phần bánh xèo để tự lấy không; khách từ chối và chatbot kết thúc hợp lý, không tạo đơn (orders rỗng đúng kỳ vọng)._
