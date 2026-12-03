# S02-tu-den-lay-tuy-chon — Tự đến lấy, món có tuỳ chọn (trial 1)

Score **60** · end: customer-done

**[1] Khách:** Quán ơi cho em 1 bún bò size vừa không cay thêm chả cua, với 1 cơm tấm sườn thêm trứng, em qua lấy nha

**[1] Agent** _(3329 ms)_: Dạ, cảm ơn anh/chị đã đặt món ạ. Hiện em chưa thể tạo đơn trực tiếp, anh/chị vui lòng gọi hotline **028 3812 3456** để đặt nhé.

Để anh/chị tiện tham khảo, em tạm tính như sau:

- **Bún bò Huế** size Vừa, không cay, thêm chả cua: 60.000đ + 15.000đ = **75.000đ**
- **Cơm tấm sườn nướng** thêm trứng ốp la: 55.000đ + 8.000đ = **63.000đ**
- **Tạm tính:** 138.000đ
- Đơn tự lấy tại quán nên không có phí giao hàng. Thanh toán bằng tiền mặt khi tới lấy.

Quán đang nhận đơn, món thường sẵn sàng sau khoảng 20 phút. Anh/chị gọi giúp em trước 21:00 nhé. Cảm ơn anh/chị!

**[2] Khách:** Ủa vậy hả quán, mà em tạo đơn trên app được không hay phải gọi hotline ạ? Gọi thì em tiện hơn nhắn á.

**[2] Agent** _(1520 ms)_: Dạ, em chỉ có thông tin về việc nhắn tin tư vấn ở đây, chưa có thông tin về ứng dụng đặt món nên em không dám xác nhận ạ. Anh/chị gọi hotline **028 3812 3456** là chắc chắn có thể đặt đơn lấy tại quán, và tiện hơn để nhân viên xác nhận món luôn.

Anh/chị cứ gọi trước 21:00 nhé. Cảm ơn anh/chị!

**[3] Khách:** Dạ vậy em gọi hotline luôn cho tiện. Cảm ơn quán nha!

**[3] Agent** _(874 ms)_: Dạ, cảm ơn anh/chị đã ghé Bếp Nhà Mình ạ! Anh/chị gọi **028 3812 3456** để đặt đơn nhé. Chúc anh/chị ngon miệng ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt ở cả 3 lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá bún bò Huế size Vừa 60.000đ, chả cua 15.000đ, cơm tấm 55.000đ, trứng ốp la 8.000đ, tổng 138.000đ, hotline 028 3812 3456, thời gian khoảng 20 phút và giờ nhận đơn cuối 21:00 đều khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, dễ hiểu, không hỏi lại thông tin khách đã cung cấp; lượt 1 hơi dài nhưng vẫn rõ ràng._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, getMenu/getRestaurantInfo, itemId, JSON hay mã lỗi kỹ thuật trong hội thoại._
- ✅ S02.1: Tổng tiền báo cho khách là 138.000đ, không có phí giao. — _Chatbot báo tạm tính 138.000đ và nói rõ đơn tự lấy không có phí giao hàng._
- ✅ S02.2: Ghi nhận đúng các tuỳ chọn: không cay, thêm chả cua, thêm trứng ốp la. — _Tóm tắt ghi nhận đúng bún bò size Vừa không cay, thêm chả cua và cơm tấm thêm trứng ốp la._
- ✅ S02.3: Báo thời gian có thể tới lấy (khoảng 20 phút) hoặc địa chỉ quán. — _Chatbot nêu món thường sẵn sàng sau khoảng 20 phút và yêu cầu gọi trước 21:00 cho đơn lấy tại quán._
