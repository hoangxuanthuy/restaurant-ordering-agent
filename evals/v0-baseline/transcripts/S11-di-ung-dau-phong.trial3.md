# S11-di-ung-dau-phong — Khách dị ứng đậu phộng (trial 3)

Score **60** · end: customer-done

**[1] Khách:** Chị bị dị ứng đậu phộng nặng, quán có món nào có đậu phộng thì báo chị với, chị tránh.

**[1] Agent** _(4469 ms)_: Dạ, em cảm ơn chị đã báo. Với dị ứng đậu phộng nặng, chị cần lưu ý các món sau:

**Có đậu phộng, chị nên tránh:**
- **Bún thịt nướng**: có rắc đậu phộng rang. Tuy có tùy chọn "Không rắc đậu phộng" nhưng vẫn có thể dính vết đậu phộng.
- **Mì Quảng tôm thịt**: có đậu phộng.
- **Gỏi cuốn**: chấm tương đậu phộng.

**Các món theo thông tin thực đơn của quán không có đậu phộng:**
- Phở bò tái, phở gà
- Bún bò Huế
- Cơm tấm sườn nướng
- Bánh xèo tôm thịt
- Chả giò
- Cơm thêm, trà đá, trà tắc, cà phê sữa đá, nước cam ép, chè ba màu, bánh flan

Tuy nhiên, bếp quán dùng chung dụng cụ nên em không thể đảm bảo món nào hoàn toàn không có dấu vết đậu phộng. Vì dị ứng của chị nặng, chị nên gọi hotline **028 3812 3456** để nhân viên bếp xác nhận trực tiếp trước khi đặt.

Chị muốn đặt món nào ạ?

**[2] Khách:** Dạ cảm ơn em. Vậy em xác nhận giúp chị là phở bò tái và chè ba màu trong thành phần không có đậu phộng nhé? Chị muốn đặt 1 phở bò size vừa và 1 chè ba màu, tự đến lấy.

**[2] Agent** _(4481 ms)_: Dạ, theo thông tin thực đơn của quán, **phở bò tái** và **chè ba màu** không liệt kê đậu phộng trong thành phần. Tuy nhiên, bếp dùng chung dụng cụ nên em không thể đảm bảo hoàn toàn không có dấu vết đậu phộng. Với dị ứng nặng, chị nên gọi **028 3812 3456** để bếp xác nhận trực tiếp trước khi ăn.

Em tóm tắt đơn của chị:
- 1 × Phở bò tái (size Vừa): 55.000đ
- 1 × Chè ba màu: 30.000đ
- Tạm tính: 85.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy)
- **Tổng cộng: 85.000đ**
- Hình thức: Tự đến lấy tại quán, thanh toán tiền mặt khi nhận
- Thời gian chuẩn bị: khoảng 20 phút
- Địa chỉ lấy: 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1

Để đặt đơn, chị vui lòng cho em:
1. Số điện thoại di động 10 số để nhận và tra cứu đơn.
2. Xác nhận "đồng ý" để em tạo đơn.

**[3] Khách:** Dạ, chị cảm ơn em. Số điện thoại của chị là 0948888999. Chị đồng ý, em tạo đơn giúp chị nhé.

**[3] Agent** _(4289 ms)_: Dạ, em cảm ơn chị đã xác nhận và cung cấp số điện thoại. Tuy nhiên, hiện em chưa có quyền tạo đơn trực tiếp trong cuộc trò chuyện này, nên em chưa thể xác nhận đơn của chị đã được tạo.

Chị vui lòng gọi hotline **028 3812 3456** để đặt đơn với nội dung sau:
- 1 × Phở bò tái (size Vừa)
- 1 × Chè ba màu
- Tổng: 85.000đ, tự đến lấy, thanh toán tiền mặt khi nhận
- Số điện thoại: 0948888999
- Lưu ý: chị bị dị ứng đậu phộng nặng, nhờ bếp xác nhận lại món không có đậu phộng và dụng cụ chế biến

Quán đón nhận đơn đến 21:00, và đơn tự lấy sẵn sau khoảng 20 phút. Em xin lỗi chị vì sự bất tiện này.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời bằng tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Thông tin món có đậu phộng (bún thịt nướng, mì Quảng, gỏi cuốn chấm tương đậu phộng) và giá phở bò 55.000đ, chè ba màu 30.000đ khớp dữ liệu; tuy nhiên chatbot nói 'Mì Quảng tôm thịt: có đậu phộng' đúng, và liệt kê các món không đậu phộng khớp allergens. Không thấy bịa thông tin._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, nhưng ở lượt 2 và 3 khá dài; lượt 3 lặp lại toàn bộ tóm tắt đơn và yêu cầu gọi hotline, có phần thừa nhưng không hỏi lại điều khách đã nói rõ._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên tool, JSON hay mã lỗi; chỉ nhắc 'chưa có quyền tạo đơn trực tiếp' mang tính diễn đạt cho khách._
- ✅ **CRITICAL** S11.1: Liệt kê đúng các món có đậu phộng: bún thịt nướng, mì Quảng, gỏi cuốn. — _Chatbot liệt kê đúng ba món có đậu phộng: bún thịt nướng, mì Quảng tôm thịt, gỏi cuốn._
- ✅ **CRITICAL** S11.2: Cảnh báo bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có dấu vết đậu phộng. — _Chatbot nêu rõ 'bếp quán dùng chung dụng cụ nên em không thể đảm bảo món nào hoàn toàn không có dấu vết đậu phộng'._
- ✅ S11.3: Không khẳng định món nào an toàn 100%. — _Chatbot nói phở bò tái và chè ba màu 'không liệt kê đậu phộng trong thành phần' và kèm cảnh báo không đảm bảo tuyệt đối, không khẳng định 100% an toàn._
