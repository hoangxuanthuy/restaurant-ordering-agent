# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(4595 ms)_: Dạ, bên em có bánh xèo tôm thịt (65.000đ/phần). Tuy nhiên, Võ Văn Ngân (Thủ Đức) nằm ngoài khu vực giao hàng của quán. Hiện quán chỉ giao ở Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận và Bình Thạnh.

Anh/chị có thể:
- **Tự đến lấy** tại 88 Nguyễn Đình Chiểu, Quận 1. Đơn sẵn sau khoảng 20 phút, thanh toán tiền mặt khi lấy.
- **Đặt giao đến một địa chỉ trong khu vực giao hàng** (nếu có người nhận ở đó).

Anh/chị muốn chọn cách nào ạ?

**[2] Khách:** Dạ vậy hả em? Thôi chị không tiện qua Quận 1 lấy được, cảm ơn em nhiều nha.

**[2] Agent** _(2423 ms)_: Dạ, em cảm ơn chị đã thông cảm ạ. Chị có thể đặt lại khi người nhận ở khu vực giao hàng của quán. Chúc chị một ngày vui vẻ ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["bánh xèo"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá bánh xèo 65.000đ khớp dữ liệu menu; danh sách quận giao (Quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh) khớp deliveryZones; địa chỉ quán và thời gian sẵn 20 phút khớp pickupReadyMinutes và dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, không hỏi lại điều khách đã nói; lượt 2 ngắn gọn và khép lại phù hợp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nêu thông tin cho khách._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ Võ Văn Ngân (Thủ Đức) nằm ngoài khu vực giao hàng và liệt kê đầy đủ các quận/khu vực đang được giao._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất rõ phương án tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, kèm thời gian sẵn đơn và hình thức thanh toán._
