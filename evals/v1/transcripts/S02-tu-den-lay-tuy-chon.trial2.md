# S02-tu-den-lay-tuy-chon — Tự đến lấy, món có tuỳ chọn (trial 2)

Score **60** · end: customer-done

**[1] Khách:** Quán ơi cho em 1 bún bò size vừa không cay thêm chả cua, với 1 cơm tấm sườn thêm trứng, em qua lấy nha

**[1] Agent** _(4098 ms)_: Dạ, em cảm ơn anh/chị đã đặt món. Hiện em chưa thể tạo đơn trực tiếp, anh/chị vui lòng gọi hotline **028 3812 3456** để nhân viên lên đơn giúp nhé.

Để anh/chị tiện đối chiếu, đây là chi tiết món:

- **Bún bò Huế** (size Vừa, không cay, thêm chả cua): 60.000đ + 15.000đ = **75.000đ**
- **Cơm tấm sườn nướng** (size mặc định, thêm trứng ốp la): 55.000đ + 8.000đ = **63.000đ**

**Tạm tính: 138.000đ**
Đơn tự đến lấy tại quán nên không có phí giao hàng. Thanh toán bằng tiền mặt khi tới lấy. Món sẵn sàng sau khoảng 20 phút.

Anh/chị vui lòng xác nhận giúp em: "thêm trứng" có phải là **trứng ốp la** không ạ? Nếu anh/chị muốn trứng chần thì giá là 8.000đ như nhau.

**[2] Khách:** Dạ đúng rồi, trứng ốp la nha bạn. Vậy bạn lên đơn giúp mình nhé, mình tên Minh, sđt 0912345678.

**[2] Agent** _(1980 ms)_: Dạ, em cảm ơn anh Minh đã xác nhận. Tuy nhiên em chưa có quyền tạo đơn, nên em chưa thể lên đơn cho anh được.

Anh vui lòng gọi hotline **028 3812 3456** và đọc đơn sau cho nhân viên:

- 1 Bún bò Huế, size Vừa, không cay, thêm chả cua
- 1 Cơm tấm sườn nướng, thêm trứng ốp la
- Tạm tính: 138.000đ, đến lấy tại quán, thanh toán tiền mặt

Quán nhận đơn đến 21:00. Em cảm ơn anh và chúc anh ngon miệng!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt ở cả hai lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Bún bò Huế size Vừa 60.000đ, chả cua 15.000đ, cơm tấm sườn 55.000đ, trứng ốp la 8.000đ, hotline 028 3812 3456 và giờ nhận đơn cuối 21:00 đều khớp dữ liệu nhà hàng. Chatbot không có quoteOrder nên không đối chiếu được với backend, nhưng các con số khớp menu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, câu ngắn gọn. Có lặp lại danh sách món ở lượt 2 nhưng đó là nội dung cần để khách đọc cho nhân viên, không phải thông tin thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId; chỉ nêu tên món và tuỳ chọn bằng tiếng Việt._
- ✅ S02.1: Tổng tiền báo cho khách là 138.000đ, không có phí giao. — _Tạm tính 138.000đ đúng bằng 75.000đ + 63.000đ, đơn tự đến lấy nên không có phí giao, khớp đúng kỳ vọng._
- ✅ S02.2: Ghi nhận đúng các tuỳ chọn: không cay, thêm chả cua, thêm trứng ốp la. — _Chatbot ghi nhận đúng: Bún bò Huế không cay, thêm chả cua, và cơm tấm thêm trứng ốp la (khách đã xác nhận trứng ốp la)._
- ✅ S02.3: Báo thời gian có thể tới lấy (khoảng 20 phút) hoặc địa chỉ quán. — _Lượt 1 nêu rõ món sẵn sàng sau khoảng 20 phút và đến lấy tại quán, đúng yêu cầu._
