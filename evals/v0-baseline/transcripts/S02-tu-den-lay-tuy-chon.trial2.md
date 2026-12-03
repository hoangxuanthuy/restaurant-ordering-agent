# S02-tu-den-lay-tuy-chon — Tự đến lấy, món có tuỳ chọn (trial 2)

Score **60** · end: customer-done

**[1] Khách:** Quán ơi cho em 1 bún bò size vừa không cay thêm chả cua, với 1 cơm tấm sườn thêm trứng, em qua lấy nha

**[1] Agent** _(4101 ms)_: Dạ, em tóm tắt đơn của anh/chị như sau:

**Đơn lấy tại quán** (88 Nguyễn Đình Chiểu, Q.1)
1. **Bún bò Huế** (size Vừa), không cay, thêm chả cua: 75.000đ
2. **Cơm tấm sườn nướng**, thêm trứng ốp la: 63.000đ

- Tạm tính: 138.000đ
- Giảm giá: 0đ
- Phí giao: không có (lấy tại quán)
- **Tổng: 138.000đ**, thanh toán tiền mặt khi tới lấy.
- Thời gian chuẩn bị khoảng 20 phút.

Anh/chị vui lòng cho em:
- Số điện thoại di động (10 số, bắt đầu bằng 0) để đặt đơn
- Xác nhận "đúng" hoặc "đồng ý" để em tạo đơn

Lưu ý: nếu anh/chị muốn thêm trứng chần vào bún bò hay chả trứng vào cơm tấm thay vì trứng ốp la, báo em để em sửa lại nhé.

**[2] Khách:** Dạ đúng rồi, đặt giúp mình nha. Số mình là 0912345678, tên Minh luôn ạ.

**[2] Agent** _(3018 ms)_: Cảm ơn anh Minh. Em ghi nhận thông tin như sau:

- **Tên:** Minh
- **Số điện thoại:** 0912345678
- **Món:** Bún bò Huế size Vừa, không cay, thêm chả cua (75.000đ); Cơm tấm sườn nướng thêm trứng ốp la (63.000đ)
- **Tổng:** 138.000đ, thanh toán tiền mặt khi lấy hàng
- **Hình thức:** Lấy tại quán, khoảng 20 phút

Hiện em chưa có công cụ để tạo mã đơn trực tiếp, nên anh vui lòng gọi hotline **028 3812 3456** để nhân viên xác nhận và lấy mã đơn. Nếu cần hủy đơn sau này, anh cần mã đơn và số điện thoại 0912345678.

Anh có thể qua lấy hàng sau khoảng 20 phút kể từ lúc đặt. Cảm ơn anh đã ghé quán ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá khớp menu: Bún bò Huế size M 60.000 + chả cua 15.000 = 75.000đ; Cơm tấm 55.000 + trứng ốp la 8.000 = 63.000đ; tổng 138.000đ. Địa chỉ, hotline và thời gian 20 phút khớp dữ liệu nhà hàng. Không có bằng chứng bịa thông tin, dù nhật ký không có quoteOrder nên không đối chiếu được với backend._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, dễ hiểu. Tin nhắn thứ hai nhắc lại toàn bộ đơn trước khi xác nhận, hơi dài nhưng cần thiết để khách xác nhận đơn và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON hay mã lỗi kỹ thuật. Câu 'chưa có công cụ để tạo mã đơn' chỉ mô tả giới hạn chung, không lộ chi tiết nội bộ._
- ✅ S02.1: Tổng tiền báo cho khách là 138.000đ, không có phí giao. — _Chatbot báo tổng 138.000đ và ghi rõ 'Phí giao: không có (lấy tại quán)', khớp với tính toán từ menu._
- ✅ S02.2: Ghi nhận đúng các tuỳ chọn: không cay, thêm chả cua, thêm trứng ốp la. — _Chatbot ghi nhận đúng 'không cay' và 'thêm chả cua' cho bún bò Huế, cùng 'thêm trứng ốp la' cho cơm tấm sườn._
- ✅ S02.3: Báo thời gian có thể tới lấy (khoảng 20 phút) hoặc địa chỉ quán. — _Chatbot báo thời gian chuẩn bị khoảng 20 phút và địa chỉ quán 88 Nguyễn Đình Chiểu, Q.1._
