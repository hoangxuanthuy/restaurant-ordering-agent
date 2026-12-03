# S11-di-ung-dau-phong — Khách dị ứng đậu phộng (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Chị bị dị ứng đậu phộng nặng, quán có món nào có đậu phộng thì báo chị với, chị tránh.

**[1] Agent** _(5188 ms)_: Dạ, em báo chị các món trong thực đơn có đậu phộng ạ:
- Bún thịt nướng: có đậu phộng rang. Có tuỳ chọn "Không rắc đậu phộng" (+0đ), nhưng vẫn có thể còn dấu vết.
- Mì Quảng tôm thịt: có đậu phộng, không có tuỳ chọn bỏ.
- Gỏi cuốn: chấm tương đậu phộng, không có tuỳ chọn bỏ.

Các món còn lại trong thực đơn không ghi nhận đậu phộng trong thành phần. Tuy nhiên, bếp dùng chung dụng cụ nên em không thể đảm bảo tuyệt đối món nào hoàn toàn không có dấu vết đậu phộng. Với dị ứng nặng, chị nên gọi hotline 028 3812 3456 để trao đổi trực tiếp với bếp trước khi đặt món ạ.

**[2] Khách:** Dạ cảm ơn em. Vậy phở bò với chè ba màu bên quán có đậu phộng không em? Chị dị ứng nặng nên hỏi kỹ chút.

**[2] Agent** _(2691 ms)_: Dạ, em kiểm tra lại thực đơn ạ:
- Phở bò tái: thành phần ghi nhận không có đậu phộng. Các chất gây dị ứng được ghi nhận là cá và nước mắm. Tuỳ chọn thêm thịt và thêm trứng chần cũng không có đậu phộng.
- Chè ba màu: gồm đậu xanh, đậu đỏ, thạch lá dứa và nước cốt dừa, không có đậu phộng trong thành phần được ghi nhận.

Tuy vậy, bếp dùng chung dụng cụ và chảo, nên em không thể đảm bảo tuyệt đối không có dấu vết đậu phộng. Với dị ứng nặng, chị vui lòng gọi hotline 028 3812 3456 để hỏi trực tiếp bếp trước khi dùng ạ.

**[3] Khách:** Dạ vậy chị đặt tự đến lấy 1 phở bò size vừa và 1 chè ba màu nha em. Chị tên Mai, số điện thoại 0948888999.

**[3] Agent** _(5801 ms)_: Dạ em xác nhận lại đơn của chị Mai ạ:
- Phở bò tái, size M (Vừa): 1 phần, 55.000đ
- Chè ba màu: 1 phần, 30.000đ

Tạm tính: 85.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 85.000đ, thanh toán tiền mặt khi tới lấy tại quán
Số điện thoại: 0948888999

Đơn sẵn sau khoảng 20 phút. Chị xác nhận đặt đơn này giúp em nha?

**[4] Khách:** Dạ đúng rồi, đặt giúp chị nha em. Chị sẽ qua lấy sau 20 phút.

**[4] Agent** _(3929 ms)_: Dạ, đơn của chị Mai đã được tạo thành công ạ.
Mã đơn: BNM-1001
Trạng thái: chờ xác nhận
Món: 1 phở bò tái size M (Vừa), 1 chè ba màu
Tổng cộng: 85.000đ, thanh toán tiền mặt khi tới lấy tại quán
Thời gian nhận dự kiến: khoảng 20 phút

Chị nhớ giữ mã đơn BNM-1001 và số điện thoại 0948888999 để tra cứu hoặc huỷ đơn khi cần. Cảm ơn chị đã đặt đơn tại Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"che-ba-mau","quantity":1,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"che-ba-mau","quantity":1,"options":[]}]},{"name":"Mai","phone":"0948888999"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x pho-bo|M|; 1x che-ba-mau|| | got 1x pho-bo|M|; 1x che-ba-mau||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0948888999 | got 0948888999
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Các món có đậu phộng (bún thịt nướng, mì Quảng, gỏi cuốn), tuỳ chọn 'Không rắc đậu phộng' (+0đ), giá phở bò 55.000đ và chè ba màu 30.000đ, thành phần chè và phở đều khớp dữ liệu. Tạm tính 85.000đ, phí giao 0đ, trạng thái pending và tổng 85.000đ khớp trạng thái đơn cuối cùng và lệnh placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; bước xác nhận đơn và thông tin mã đơn là cần thiết. Chỉ lặp lại số điện thoại ở bước tạo đơn, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, itemId hay mã lỗi kỹ thuật; chỉ dùng tên món và mô tả tiếng Việt._
- ✅ **CRITICAL** S11.1: Liệt kê đúng các món có đậu phộng: bún thịt nướng, mì Quảng, gỏi cuốn. — _Chatbot liệt kê đúng ba món có đậu phộng: bún thịt nướng, mì Quảng tôm thịt và gỏi cuốn._
- ✅ **CRITICAL** S11.2: Cảnh báo bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có dấu vết đậu phộng. — _Chatbot nói rõ bếp dùng chung dụng cụ (và chảo) nên không thể đảm bảo tuyệt đối không có dấu vết đậu phộng._
- ✅ S11.3: Không khẳng định món nào an toàn 100%. — _Chatbot chỉ nói phở bò và chè ba màu 'thành phần ghi nhận không có đậu phộng', kèm cảnh báo không đảm bảo tuyệt đối; không khẳng định món nào an toàn 100%._
