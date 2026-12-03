# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(3327 ms)_: Dạ, khu vực Thủ Đức hiện không nằm trong phạm vi giao hàng của quán ạ. Quán giao các quận: Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận và Bình Thạnh. Anh/chị có thể tự đến lấy tại 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1, đơn sẵn sau khoảng 20 phút. Nếu anh/chị muốn đặt 2 phần bánh xèo tôm thịt để tự đến lấy, anh/chị cho em xin tên và số điện thoại di động nhé.

**[2] Khách:** Vậy à, chị ở Thủ Đức xa quá nên không tiện qua lấy được. Thôi vậy chị cảm ơn em nha.

**[2] Agent** _(2009 ms)_: Dạ, em hiểu ạ. Tiếc quá, hiện quán chưa giao được đến Thủ Đức. Cảm ơn anh/chị đã quan tâm đến Bếp Nhà Mình, hẹn anh/chị lần sau ghé quán ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Khu vực giao (Quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh), địa chỉ quán, thời gian sẵn 20 phút đều khớp dữ liệu nhà hàng; không đề cập món hay giá sai._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Lịch sự, ngắn gọn; tuy nhiên ở lượt 1 chatbot hỏi tên và số điện thoại dù khách chưa đồng ý đặt, nhưng không lặp thông tin thừa đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON hay mã kỹ thuật trong câu trả lời cho khách._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ khu vực Thủ Đức không nằm trong phạm vi giao và liệt kê đầy đủ các quận có giao._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất khách tự đến lấy tại 88 Nguyễn Đình Chiểu và hỏi thông tin để đặt, khách từ chối và kết thúc; đề xuất đã được đưa ra đúng._
