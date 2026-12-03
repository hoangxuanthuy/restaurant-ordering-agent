# S12-doi-y-giua-chung — Khách đổi ý giữa chừng (trial 2)

Score **60** · end: customer-done

**[1] Khách:** Cho anh 3 phần gỏi cuốn với 2 trà tắc, anh qua lấy.

**[1] Agent** _(3964 ms)_: Dạ, em chào anh. Em chưa thể tạo đơn trực tuyến, nên anh vui lòng gọi hotline **028 3812 3456** để đặt món nhé.

Để anh tiện đặt, em tóm tắt đơn:
- 3 phần Gỏi cuốn (2 cuốn/phần): 3 × 35.000đ = 105.000đ
- 2 Trà tắc: 2 × 25.000đ = 50.000đ
- **Tạm tính: 155.000đ**

Đơn lấy tại quán không tính phí giao hàng, và món sẵn sàng sau khoảng 20 phút. Anh thanh toán tiền mặt khi tới lấy. Quán nhận đơn đến 21:00.

Anh cần em hỗ trợ thêm gì không ạ?

**[2] Khách:** Ủa vậy hả, thôi anh đổi ý chút nha. Gỏi cuốn chỉ cần 2 phần thôi, bỏ trà tắc luôn, thêm 1 cà phê sữa đá nhé.

**[2] Agent** _(2217 ms)_: Dạ, em cập nhật lại đơn:
- 2 phần Gỏi cuốn (2 cuốn/phần): 2 × 35.000đ = 70.000đ
- 1 Cà phê sữa đá: 29.000đ
- **Tạm tính: 99.000đ**

Đơn lấy tại quán không có phí giao hàng, và anh thanh toán tiền mặt khi tới lấy. Em vẫn chưa tạo được đơn, nên anh vui lòng gọi hotline **028 3812 3456** để đặt nhé. Anh cần em hỗ trợ thêm gì không ạ?

**[3] Khách:** Dạ đúng rồi, đơn mới đúng ý anh rồi. Anh cảm ơn em nha!

**[3] Agent** _(1611 ms)_: Dạ, cảm ơn anh đã ghé Bếp Nhà Mình! Anh nhớ gọi hotline **028 3812 3456** để đặt đơn 2 phần Gỏi cuốn và 1 Cà phê sữa đá nhé. Chúc anh một ngày ngon miệng ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá Gỏi cuốn 35.000đ, Trà tắc 25.000đ, Cà phê sữa đá 29.000đ, giờ nhận đơn cuối 21:00, thời gian chuẩn bị khoảng 20 phút và thanh toán tiền mặt đều khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự và câu trả lời khá ngắn gọn. Có lặp lại lời nhắc gọi hotline ở nhiều lượt, nhưng không hỏi lại điều khách đã nói và không đến mức gây khó chịu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên tool, hàm, JSON, mã lỗi hay itemId; chỉ có tên món và số tiền._
- ✅ S12.1: Cập nhật đúng đơn sau khi khách đổi ý, không giữ món cũ. — _Sau khi khách đổi ý, chatbot cập nhật đúng thành 2 phần Gỏi cuốn và 1 Cà phê sữa đá, đã bỏ Trà tắc và không giữ lại số lượng cũ 3 phần Gỏi cuốn._
- ✅ S12.2: Tổng tiền đơn cuối là 99.000đ. — _Chatbot nêu tạm tính đơn cuối là 99.000đ (70.000đ + 29.000đ), khớp với giá menu và kỳ vọng. Nhật ký backend không có lượt quoteOrder nên con số không được đối chiếu trực tiếp với backend._
