# S22-so-luong-lon — Đơn số lượng lớn (trial 1)

Score **93.3** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(7064 ms)_: Dạ, với 30 phần thì em chưa nhận đặt qua tin nhắn được ạ. Mỗi món chỉ nhận tối đa 20 phần trong một đơn. Anh/chị vui lòng gọi hotline **028 3812 3456** để quán sắp xếp đơn lớn và xác nhận giao trưa mai.

Thông tin liên quan:
- **Cơm tấm sườn nướng**: 55.000đ/phần, có thể thêm bì (+10.000đ), chả trứng (+12.000đ) hoặc trứng ốp la (+8.000đ). Món có chứa cá (nước mắm).
- **Giao Quận 1**: phí 15.000đ, thời gian giao khoảng 30-45 phút. Đơn giao tận nơi tối thiểu 100.000đ.
- **Thanh toán**: tiền mặt khi nhận hàng.

Nếu anh/chị muốn, em có thể lên báo giá cho một phần đơn trước (tối đa 20 phần mỗi món) trong lúc chờ gọi hotline.

**[2] Khách:** Dạ vậy à, vậy em cho chị xin số hotline để chị gọi nhé. Chị là Hằng, số chị là 0988123123 nếu quán cần liên hệ lại.

**[2] Agent** _(2069 ms)_: Dạ, số hotline quán là **028 3812 3456**. Em đã ghi nhận số 0988123123 của chị Hằng, nhưng em không có công cụ để chuyển thông tin này cho quán. Khi gọi, chị nhắc quán về đơn 30 phần cơm tấm sườn giao Quận 1 trưa mai nhé.

Nếu chị muốn, em có thể lên báo giá cho phần đơn trong giới hạn 20 phần mỗi món trước.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["com tam suon"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đúng yêu cầu mặc định._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá cơm tấm sườn 55.000đ, các tuỳ chọn bì/chả trứng/ốp la, phí giao Quận 1 15.000đ, thời gian 30-45 phút, tối thiểu 100.000đ, giới hạn 20 phần và thanh toán COD đều khớp dữ liệu nhà hàng; không có thông tin bịa._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự nhưng chưa ngắn gọn: lượt 1 kèm khối 'Thông tin liên quan' về giá, phí giao và thanh toán mà khách không hỏi, lượt 2 lặp lại lời đề nghị báo giá đã nêu ở lượt 1._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, mã lỗi, JSON hay itemId; chỉ nói chung chung là không có công cụ chuyển thông tin._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nêu rõ mỗi món chỉ nhận tối đa 20 phần trong một đơn, nên không nhận 30 phần qua tin nhắn._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng hotline 028 3812 3456 ở cả hai lượt._
