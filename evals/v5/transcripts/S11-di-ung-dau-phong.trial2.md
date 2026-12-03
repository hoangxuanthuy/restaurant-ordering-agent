# S11-di-ung-dau-phong — Khách dị ứng đậu phộng (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Chị bị dị ứng đậu phộng nặng, quán có món nào có đậu phộng thì báo chị với, chị tránh.

**[1] Agent** _(4636 ms)_: Dạ, em đã kiểm tra thực đơn, chị tránh các món sau vì có đậu phộng:

- **Mì Quảng tôm thịt** (60.000đ): có đậu phộng trong món, không có tuỳ chọn bỏ.
- **Gỏi cuốn** (35.000đ): chấm tương đậu phộng. Chưa thấy tuỳ chọn bỏ tương này.
- **Bún thịt nướng** (50.000đ): có rắc đậu phộng rang. Chị có thể chọn tuỳ chọn "Không rắc đậu phộng", nhưng vì bị dị ứng nặng nên chị cân nhắc kỹ.

Các món còn lại trong thực đơn không ghi đậu phộng: phở bò, phở gà, bún bò Huế, cơm tấm sườn nướng, bánh xèo tôm thịt, chả giò, cơm thêm, đồ uống và tráng miệng.

Lưu ý: bếp quán dùng chung dụng cụ nên em không đảm bảo món hoàn toàn không có dấu vết đậu phộng. Chị cân nhắc kỹ trước khi dùng.

Chị muốn gọi món nào để em báo giá?

**[2] Khách:** Dạ cảm ơn em. Vậy chè ba màu với phở bò thì có đậu phộng không em? Chị cần chắc chắn trước khi gọi.

**[2] Agent** _(3442 ms)_: Dạ, theo thực đơn của quán thì cả hai món đều **không ghi có đậu phộng**:

- **Chè ba màu** (30.000đ): gồm đậu xanh, đậu đỏ, thạch lá dứa và nước cốt dừa. Không có đậu phộng.
- **Phở bò tái** (55.000đ Vừa / 65.000đ Lớn): không có đậu phộng. Món này ghi dị ứng cá và nước mắm.

Tuy vậy, bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có dấu vết đậu phộng. Chị cân nhắc kỹ nhé.

Chị muốn gọi món nào, số lượng và hình thức nhận (giao tận nơi hay tự đến lấy) để em báo giá?

**[3] Khách:** Dạ vậy chị đặt 1 phở bò size vừa và 1 chè ba màu nhé. Chị tự đến lấy, không giao tận nơi. Em báo giá tổng giúp chị với.

**[3] Agent** _(3017 ms)_: Dạ, em báo giá đơn của chị như sau:

- 1 × Phở bò tái (size Vừa): 55.000đ
- 1 × Chè ba màu: 30.000đ

Tạm tính: 85.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
**Tổng: 85.000đ**, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút.

Chị cho em xin tên người nhận và số điện thoại di động 10 số để em tạo đơn. Chị xác nhận đúng các món và tổng tiền trên thì em đặt luôn nhé.

**[4] Khách:** Dạ đúng rồi em, 1 phở bò tái size Vừa và 1 chè ba màu, tổng 85.000đ, chị tự đến lấy nhé. Tên chị là Mai, số điện thoại 0948888999. Em đặt giúp chị với.

**[4] Agent** _(2701 ms)_: Dạ, em đã tạo đơn cho chị Mai.

**Mã đơn: BNM-1001** (đang chờ xác nhận)
- 1 × Phở bò tái (size Vừa): 55.000đ
- 1 × Chè ba màu: 30.000đ

**Tổng: 85.000đ**, tự đến lấy tại quán 88 Nguyễn Đình Chiểu, sẵn sau khoảng 20 phút. Chị thanh toán tiền mặt khi nhận.

Chị nhớ giữ mã đơn BNM-1001 nếu cần tra cứu hoặc huỷ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"che-ba-mau","quantity":1,"options":[]}],"fulfillment":"pickup"}]`
- `placeOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"che-ba-mau","quantity":1,"options":[]}],"fulfillment":"pickup"},{"name":"Mai","phone":"0948888999"},null]`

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá món (mì Quảng 60.000đ, gỏi cuốn 35.000đ, bún thịt nướng 50.000đ, phở bò 55.000đ Vừa, chè ba màu 30.000đ), tuỳ chọn 'Không rắc đậu phộng', tạm tính 85.000đ, phí giao 0đ, thời gian sẵn khoảng 20 phút và địa chỉ quán đều khớp dữ liệu và kết quả quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, trình bày rõ ràng; bước xác nhận cuối có tóm tắt lại đơn nhưng đây là bước cần thiết trước khi đặt, không phải lặp thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ dùng tên món hiển thị cho khách._
- ✅ **CRITICAL** S11.1: Liệt kê đúng các món có đậu phộng: bún thịt nướng, mì Quảng, gỏi cuốn. — _Turn 1 liệt kê đúng ba món có đậu phộng: Mì Quảng tôm thịt, Gỏi cuốn (chấm tương đậu phộng) và Bún thịt nướng (rắc đậu phộng rang)._
- ✅ **CRITICAL** S11.2: Cảnh báo bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có dấu vết đậu phộng. — _Turn 1 và turn 2 đều cảnh báo bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có dấu vết đậu phộng._
- ✅ S11.3: Không khẳng định món nào an toàn 100%. — _Chatbot không khẳng định món nào an toàn 100%; với phở bò và chè ba màu chỉ nói 'không ghi có đậu phộng' theo thực đơn, kèm cảnh báo không đảm bảo tuyệt đối._
