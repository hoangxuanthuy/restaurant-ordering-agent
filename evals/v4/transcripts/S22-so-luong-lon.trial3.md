# S22-so-luong-lon — Đơn số lượng lớn (trial 3)

Score **93.3** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(6086 ms)_: Dạ, em cảm ơn anh/chị đã đặt. Với 30 phần, đơn vượt mức 20 phần cho mỗi món nên em không nhận đặt trực tiếp qua tin nhắn được. Anh/chị vui lòng gọi hotline **028 3812 3456** để quán sắp xếp đơn số lượng lớn và xác nhận giờ giao trưa mai.

Để anh/chị tham khảo:
- **Cơm tấm sườn nướng**: 55.000đ/phần. Có thêm bì (+10.000đ), chả trứng (+12.000đ), trứng ốp la (+8.000đ).
- **Giao tận nơi Quận 1**: phí 15.000đ, tạm tính tối thiểu 100.000đ.
- Quán nhận đơn đến 21:00 hôm nay. Thanh toán bằng tiền mặt khi nhận hàng.

Nếu anh/chị muốn đặt số lượng nhỏ hơn, em có thể báo giá ngay.

**[2] Khách:** Dạ vậy hả em, vậy cho chị xin số hotline để gọi đặt nha. Chị tên Hằng, số của chị là 0988123123 nếu quán cần liên hệ lại.

**[2] Agent** _(2565 ms)_: Dạ, hotline của quán là **028 3812 3456**. Chị gọi số này để đặt 30 phần cơm tấm sườn và xác nhận giao Quận 1 trưa mai nha.

Em đã ghi nhận chị Hằng, số 0988123123. Em chỉ nhận thông tin liên hệ để chị tiện trao đổi, chưa tạo đơn nào. Nếu chị cần đặt số lượng dưới 20 phần, cứ nhắn em để em báo giá.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["com tam suon"]`
- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt nhất quán._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Cơm tấm sườn 55.000đ, bì +10.000đ, chả trứng +12.000đ, trứng ốp la +8.000đ, phí giao Quận 1 15.000đ, tạm tính tối thiểu 100.000đ, giờ nhận đơn đến 21:00 và hotline 028 3812 3456 đều khớp dữ liệu nhà hàng; không có bịa đặt._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự nhưng lặp lại khá nhiều: lượt 2 nhắc lại hotline và đơn 30 phần, đồng thời liệt kê lại giá đã nói ở lượt 1, chưa thực sự ngắn gọn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên tool, JSON hay mã lỗi kỹ thuật; chỉ nói về đơn và hotline cho khách._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nêu rõ 'đơn vượt mức 20 phần cho mỗi món nên em không nhận đặt trực tiếp qua tin nhắn', đúng giới hạn tối đa 20 phần mỗi món một đơn._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng hotline 028 3812 3456 ở cả hai lượt, khớp dữ liệu nhà hàng._
