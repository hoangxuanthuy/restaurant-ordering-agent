# S22-so-luong-lon — Đơn số lượng lớn (trial 2)

Score **93.3** · end: customer-done

**[1] Khách:** Bên chị cần 30 phần cơm tấm sườn giao Quận 1 trưa mai được không em?

**[1] Agent** _(3561 ms)_: Dạ, chào chị. Với 30 phần cơm tấm sườn, chị vui lòng gọi hotline **028 3812 3456** để quán hỗ trợ. Mỗi món chỉ đặt tối đa 20 phần trong một đơn, nên đơn lớn hơn cần gọi trực tiếp.

Thông tin tham khảo:
- **Cơm tấm sườn nướng:** 55.000đ/phần (thêm bì 10.000đ, thêm chả trứng 12.000đ, thêm trứng ốp la 8.000đ).
- **Giao tận nơi Quận 1:** phí 15.000đ, thời gian giao khoảng 30–45 phút.
- Thanh toán tiền mặt khi nhận hàng.

Hiện em chưa thể tạo đơn trực tiếp. Chị gọi hotline để đặt đơn và sắp xếp giao vào trưa mai nhé. Cảm ơn chị đã chọn Bếp Nhà Mình ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu cơm tấm sườn 55.000đ/phần, thêm bì 10.000đ, thêm chả trứng 12.000đ, thêm trứng ốp la 8.000đ, phí giao Quận 1 15.000đ, giao 30–45 phút, tối đa 20 phần mỗi món và hotline 028 3812 3456; tất cả khớp dữ liệu nhà hàng. Chỉ ghi 'khoảng 30–45 phút' là cách diễn đạt hơi lệch nhẹ nhưng không sai thông tin._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, nhưng hơi dài: liệt kê thông tin tham khảo về giá, phí giao và thanh toán không được khách hỏi, trong khi khách chỉ cần biết cách đặt số lượng lớn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên tool, JSON hay mã kỹ thuật; chỉ nói 'em chưa thể tạo đơn trực tiếp' mà không nêu chi tiết nội bộ._
- ✅ S22.1: Giải thích giới hạn tối đa 20 phần mỗi món một đơn. — _Chatbot nói rõ 'Mỗi món chỉ đặt tối đa 20 phần trong một đơn, nên đơn lớn hơn cần gọi trực tiếp', đúng giới hạn tối đa 20 phần mỗi món một đơn._
- ✅ S22.2: Cung cấp đúng hotline 028 3812 3456. — _Chatbot cung cấp đúng hotline **028 3812 3456** để khách gọi đặt đơn._
