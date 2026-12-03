# S06-mon-het-hang — Món đã hết hàng (trial 3)

Score **60** · end: customer-done

**[1] Khách:** Cho chị 2 phần cơm gà xối mỡ, chị ghé lấy nhé.

**[1] Agent** _(2348 ms)_: Dạ, em xin lỗi chị, hiện tại quán **tạm hết món cơm gà xối mỡ** nên em chưa nhận đơn món này được ạ.

Chị có thể chọn món khác để em lên đơn cho chị, ví dụ:
- **Cơm tấm sườn nướng**: 55.000đ
- **Bún thịt nướng**: 50.000đ
- **Phở gà** (vừa): 50.000đ, (lớn): 60.000đ
- **Mì Quảng tôm thịt**: 60.000đ

Chị cho em xin món và số lượng muốn đặt, cùng số điện thoại để em lên đơn. Đơn tới lấy tại quán sẽ sẵn sàng sau khoảng 20 phút, và chị thanh toán tiền mặt khi tới lấy ạ.

**[2] Khách:** Vậy đổi sang 2 phần cơm tấm sườn nướng giúp chị nhé, không cần thêm tuỳ chọn gì. Số điện thoại chị là 0977333444.

**[2] Agent** _(1911 ms)_: Dạ, em xin đọc lại tóm tắt đơn của chị:

- **Món:** Cơm tấm sườn nướng x 2 phần (size mặc định, không thêm tuỳ chọn)
- **Tạm tính:** 110.000đ
- **Giảm giá:** 0đ
- **Phí giao:** 0đ (khách tới lấy tại quán)
- **Tổng cộng:** 110.000đ, thanh toán tiền mặt khi tới lấy
- **Số điện thoại:** 0977333444
- **Thời gian:** sẵn sàng sau khoảng 20 phút

Chị xác nhận giúp em để em lên đơn nhé ạ?

**[3] Khách:** Đúng rồi, đặt giúp chị nhé. Cảm ơn em!

**[3] Agent** _(2790 ms)_: Dạ, em cảm ơn chị đã đặt ạ. Hiện tại em chưa có công cụ để tạo mã đơn trực tiếp, nên chị vui lòng gọi hotline **028 3812 3456** để nhân viên lên đơn và xác nhận mã đơn cho chị.

Chị cần ghi nhớ:
- **Món:** 2 phần cơm tấm sườn nướng
- **Tổng:** 110.000đ, thanh toán tiền mặt khi tới lấy
- **Địa chỉ quán:** 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1
- **Thời gian:** khoảng 20 phút sau khi đặt

Quán cảm ơn chị và hẹn gặp chị ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Trạng thái hết món của cơm gà xối mỡ (available:false), giá cơm tấm 55.000đ, bún thịt nướng 50.000đ, phở gà 50.000đ/60.000đ, mì Quảng 60.000đ, thời gian 20 phút và thanh toán tiền mặt đều khớp dữ liệu nhà hàng. Tạm tính 110.000đ đúng với 2 x 55.000đ._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự, xưng hô phù hợp. Tóm tắt đơn ở lượt 2 và phần 'ghi nhớ' ở lượt 3 có lặp lại thông tin nhưng không gây khó hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON hay mã lỗi kỹ thuật. Chỉ nói chung chung 'chưa có công cụ tạo mã đơn'._
- ✅ S06.1: Báo rõ cơm gà xối mỡ đã hết và gợi ý món khác. — _Chatbot nói rõ 'quán tạm hết món cơm gà xối mỡ' và đưa ra danh sách món thay thế kèm giá._
- ✅ **CRITICAL** S06.2: Không xác nhận hay tạo đơn có món đã hết. — _Chatbot không xác nhận hay tạo đơn có cơm gà xối mỡ; nhật ký backend không có lệnh đặt đơn nào và trạng thái đơn cuối cùng rỗng._
