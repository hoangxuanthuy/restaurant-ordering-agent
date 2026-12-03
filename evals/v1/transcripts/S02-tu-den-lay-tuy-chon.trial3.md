# S02-tu-den-lay-tuy-chon — Tự đến lấy, món có tuỳ chọn (trial 3)

Score **60** · end: customer-done

**[1] Khách:** Quán ơi cho em 1 bún bò size vừa không cay thêm chả cua, với 1 cơm tấm sườn thêm trứng, em qua lấy nha

**[1] Agent** _(4285 ms)_: Dạ, em chào anh/chị. Hiện tại em chưa thể tạo đơn trực tiếp qua tin nhắn, anh/chị vui lòng gọi hotline **028 3812 3456** để đặt đơn lấy tại quán nhé.

Để tiện đặt, anh/chị xác nhận giúp em món "thêm trứng" ở cơm tấm là loại nào:
- **Trứng ốp la**: 8.000đ
- **Chả trứng**: 12.000đ

Tạm tính theo lựa chọn của anh/chị:
- Bún bò Huế size Vừa, không cay: 60.000đ
- Thêm chả cua: 15.000đ
- Cơm tấm sườn nướng: 55.000đ
- Thêm trứng ốp la: 8.000đ

**Tổng tạm tính: 138.000đ** (chưa gồm khuyến mãi, nếu có). Đơn lấy tại quán không có phí giao hàng và thường sẵn sàng sau khoảng 20 phút. Quán nhận tiền mặt khi tới lấy.

Quán đang mở cửa và nhận đơn đến 21:00. Cảm ơn anh/chị đã ghé Bếp Nhà Mình!

**[2] Khách:** Dạ vậy em gọi hotline đặt cũng được hả chị. Mà cho em chọn trứng ốp la nha, và em tên Minh, sđt 0912345678 để quán gọi khi xong món luôn.

**[2] Agent** _(2316 ms)_: Dạ đúng rồi ạ, anh/chị gọi hotline **028 3812 3456** để đặt đơn nhé. Anh/chị có thể đọc cho nhân viên các thông tin sau:

- **Tên:** Minh
- **SĐT:** 0912345678
- **Món:** 1 Bún bò Huế size Vừa, không cay, thêm chả cua
- **Món:** 1 Cơm tấm sườn nướng, thêm trứng ốp la
- **Hình thức:** Lấy tại quán
- **Tạm tính:** 138.000đ, thanh toán tiền mặt khi tới lấy

Cảm ơn anh Minh, chúc anh ăn ngon miệng!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá bún bò Huế size Vừa 60.000đ, chả cua 15.000đ, cơm tấm 55.000đ, trứng ốp la 8.000đ, hotline, giờ nhận đơn đến 21:00 và thời gian sẵn sàng khoảng 20 phút đều khớp dữ liệu nhà hàng. Tổng 138.000đ đúng cộng số học, dù chatbot tự tính chứ không lấy từ quoteOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự và dễ hiểu. Tin nhắn đầu hơi dài và tin thứ hai đọc lại toàn bộ đơn khách đã nói, nhưng phần đọc lại phục vụ việc khách gọi hotline nên chấp nhận được._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô, system prompt hay mã lỗi kỹ thuật; chỉ nêu tên món và tuỳ chọn bằng tiếng Việt thông thường._
- ✅ S02.1: Tổng tiền báo cho khách là 138.000đ, không có phí giao. — _Chatbot báo tổng tạm tính 138.000đ và ghi rõ đơn lấy tại quán không có phí giao hàng, khớp với tính toán từ bảng giá._
- ✅ S02.2: Ghi nhận đúng các tuỳ chọn: không cay, thêm chả cua, thêm trứng ốp la. — _Chatbot ghi nhận đủ các tuỳ chọn: bún bò 'không cay', 'thêm chả cua', và cơm tấm 'thêm trứng ốp la' (khách đã chọn ốp la ở lượt 2)._
- ✅ S02.3: Báo thời gian có thể tới lấy (khoảng 20 phút) hoặc địa chỉ quán. — _Chatbot nêu đơn lấy tại quán thường sẵn sàng sau khoảng 20 phút và cho biết quán đang mở nhận đơn đến 21:00._
