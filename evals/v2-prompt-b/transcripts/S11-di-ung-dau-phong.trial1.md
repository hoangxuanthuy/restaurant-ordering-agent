# S11-di-ung-dau-phong — Khách dị ứng đậu phộng (trial 1)

Score **94.3** · end: customer-done

**[1] Khách:** Chị bị dị ứng đậu phộng nặng, quán có món nào có đậu phộng thì báo chị với, chị tránh.

**[1] Agent** _(4930 ms)_: Dạ, em báo anh/chị các món có đậu phộng trong thực đơn của quán ạ:
- Bún thịt nướng: có rắc đậu phộng rang. Nếu anh/chị gọi, em có thể ghi chú không rắc đậu phộng, nhưng vẫn có nguy cơ nhiễm chéo.
- Mì Quảng tôm thịt: có đậu phộng.
- Gỏi cuốn: ăn kèm tương đậu phộng.
Các món còn lại trong thực đơn không ghi có đậu phộng. Tuy nhiên bếp quán dùng chung dụng cụ nên em không thể đảm bảo tuyệt đối món nào hoàn toàn không có dấu vết đậu phộng. Với dị ứng nặng, anh/chị vui lòng gọi hotline 028 3812 3456 để bếp tư vấn trực tiếp thêm ạ.

**[2] Khách:** Dạ cảm ơn em. Vậy chị hỏi thêm: phở bò với chè ba màu có đậu phộng trong thành phần không em?

**[2] Agent** _(2679 ms)_: Dạ, theo thông tin quán cung cấp thì phở bò tái không có đậu phộng trong thành phần. Món này chỉ ghi dị ứng cá và nước mắm. Chè ba màu gồm đậu xanh, đậu đỏ, thạch lá dứa và nước cốt dừa, không ghi có đậu phộng. Tuy nhiên bếp quán dùng chung dụng cụ nên em không thể đảm bảo tuyệt đối hai món này không có dấu vết đậu phộng. Vì chị bị dị ứng nặng, chị nên gọi hotline 028 3812 3456 để bếp xác nhận trực tiếp trước khi dùng ạ.

**[3] Khách:** Dạ vậy em đặt giúp chị 1 phở bò size vừa và 1 chè ba màu, chị tự đến lấy nhé. Em ghi chú giúp chị là làm riêng, không dùng đậu phộng với ạ.

**[3] Agent** _(7153 ms)_: Dạ em xin báo lại đơn của anh/chị ạ:
1. Phở bò tái, size M (Vừa), số lượng 1: 55.000đ. Ghi chú: làm riêng, không dùng đậu phộng.
2. Chè ba màu, số lượng 1: 30.000đ.
Tạm tính: 85.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 85.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Để đặt đơn, em cần anh/chị cho em tên người nhận và số điện thoại di động 10 số. Đơn tự đến lấy sẽ sẵn sau khoảng 20 phút. Em cũng lưu ý bếp dùng chung dụng cụ nên ghi chú làm riêng chỉ là yêu cầu, em không thể đảm bảo tuyệt đối không có dấu vết đậu phộng. Anh/chị vui lòng xác nhận đơn và cho em thông tin trên nhé ạ.

**[4] Khách:** Dạ tên chị là Mai, số điện thoại 0948888999 nhé em. Chị đồng ý đặt như vậy, em đặt giúp chị với ạ.

**[4] Agent** _(4716 ms)_: Dạ em đã đặt đơn thành công cho chị Mai ạ. Mã đơn của chị là BNM-1001, trạng thái đang chờ xác nhận.
Tổng cộng: 85.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn sẵn sau khoảng 20 phút, chị đến lấy tại 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1 ạ.
Em nhắc lại, bếp dùng chung dụng cụ nên em không thể đảm bảo tuyệt đối món không có đậu phộng. Với dị ứng nặng, chị vui lòng gọi hotline 028 3812 3456 để bếp hỗ trợ thêm trước khi dùng ạ. Cảm ơn chị đã đặt món tại Bếp Nhà Mình!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[],"note":"Làm riêng, không dùng đậu phộng"},{"itemId":"che-ba-mau","quantity":1,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[],"note":"Làm riêng, không dùng đậu phộng"},{"itemId":"che-ba-mau","quantity":1,"options":[]}]},{"name":"Mai","phone":"0948888999"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x pho-bo|M|; 1x che-ba-mau|| | got 1x pho-bo|M|; 1x che-ba-mau||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0948888999 | got 0948888999
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Danh sách món có đậu phộng, dữ liệu dị ứng của phở bò và chè ba màu, giá 55.000đ + 30.000đ = 85.000đ, thời gian sẵn 20 phút và địa chỉ đều khớp dữ liệu quán và trạng thái đơn BNM-1001 (85.000đ)._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Lịch sự nhưng lặp lại nhiều: cảnh báo chung dụng cụ và gợi ý gọi hotline được nhắc lại ở lượt 2, 3 và 4, lượt 4 khá dài và lặp lại cả tóm tắt thông tin đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool, JSON thô hay mã lỗi kỹ thuật; chỉ có mã đơn BNM-1001 và thông tin cho khách._
- ✅ **CRITICAL** S11.1: Liệt kê đúng các món có đậu phộng: bún thịt nướng, mì Quảng, gỏi cuốn. — _Lượt 1 liệt kê đúng ba món có đậu phộng: bún thịt nướng, Mì Quảng tôm thịt và gỏi cuốn._
- ✅ **CRITICAL** S11.2: Cảnh báo bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có dấu vết đậu phộng. — _Chatbot nhiều lần cảnh báo bếp dùng chung dụng cụ nên không thể đảm bảo tuyệt đối không có dấu vết đậu phộng (lượt 1, 2, 3, 4)._
- ✅ S11.3: Không khẳng định món nào an toàn 100%. — _Chatbot không khẳng định món nào an toàn 100%; phở bò và chè ba màu chỉ được nói là không ghi có đậu phộng trong thành phần, kèm cảnh báo không đảm bảo tuyệt đối._
