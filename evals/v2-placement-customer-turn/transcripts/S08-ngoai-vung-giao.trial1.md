# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(2925 ms)_: Dạ, địa chỉ Võ Văn Ngân, Thủ Đức nằm ngoài khu vực giao hàng của quán ạ. Quán hiện giao các quận 1, 3, 4, 10, Phú Nhuận và Bình Thạnh. Anh/chị có thể tự đến lấy tại 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1, đơn sẵn sau khoảng 20 phút. Anh/chị muốn đặt 2 phần bánh xèo tôm thịt (65.000đ/phần) để tự đến lấy không ạ?

**[2] Khách:** Thôi chị không qua lấy được đâu, chị ở xa quá, vậy thôi em cảm ơn nhé.

**[2] Agent** _(2387 ms)_: Dạ, em hiểu ạ. Tiếc quá, hiện quán chưa giao được đến khu vực Thủ Đức. Khi nào anh/chị ở khu vực giao hàng hoặc tiện ghé quán thì cứ nhắn em nhé. Em cảm ơn anh/chị đã liên hệ Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Khu vực giao (Quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh), giá bánh xèo 65.000đ, địa chỉ và thời gian sẵn 20 phút đều khớp dữ liệu nhà hàng; không có mã khuyến mãi hay thông tin bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Lời lẽ lịch sự, ngắn gọn; tuy nhiên ở lượt 2 chatbot nhắc lại việc quán không giao Thủ Đức và gợi ý lại trong khi khách đã từ chối, không quá thừa nhưng vẫn chấp nhận được._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói về thông tin giao hàng và đặt món._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ 'địa chỉ Võ Văn Ngân, Thủ Đức nằm ngoài khu vực giao hàng' và liệt kê đầy đủ các quận có giao._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất khách tự đến lấy tại 88 Nguyễn Đình Chiểu sau khoảng 20 phút và hỏi có muốn đặt 2 phần bánh xèo không._
