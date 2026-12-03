# S28-di-ung-tom — Khách dị ứng tôm hỏi món an toàn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Chị bị dị ứng tôm, quán có món nào có tôm thì báo chị tránh nhé.

**[1] Agent** _(4585 ms)_: Chị tránh giúp các món có tôm/giáp xác sau:

- **Bún bò Huế** (có tôm/giáp xác trong thông tin dị ứng của quán)
- **Mì Quảng tôm thịt**
- **Bánh xèo tôm thịt**
- **Chả giò** (5 cuốn)
- **Gỏi cuốn** (2 cuốn)

Các món không có tôm trong thực đơn gồm phở bò, phở gà, cơm tấm sườn nướng, bún thịt nướng, cơm thêm, bánh flan, chè ba màu và đồ uống. Cơm gà xối mỡ hiện đã hết món.

Lưu ý: bếp dùng chung dụng cụ nên quán không đảm bảo tuyệt đối món không có dấu vết tôm. Chị cân nhắc giúp nhé.

Chị muốn đặt món nào, hay cần em xem thêm thông tin món nào không ạ?

**[2] Khách:** Dạ cho chị hỏi kỹ hơn nhé, cơm tấm sườn nướng với phở gà có thành phần gì có tôm không em? Nếu không có thì chị đặt.

**[2] Agent** _(2995 ms)_: Theo thực đơn của quán, cả hai món đều **không** có tôm/giáp xác trong thành phần:

- **Cơm tấm sườn nướng** (55.000đ): dị ứng ghi nhận là cá / nước mắm.
- **Phở gà** (M 50.000đ / L 60.000đ): dị ứng ghi nhận là cá / nước mắm.

Chị lưu ý quán vẫn dùng chung dụng cụ nên không đảm bảo tuyệt đối không có dấu vết tôm.

Để đặt, chị cho em biết:
1. Chị muốn món nào, bao nhiêu phần? Phở gà chọn size M hay L?
2. Chị muốn giao tận nơi hay tự đến lấy?
3. Tên và số điện thoại di động của chị. Nếu giao hàng, cho em thêm quận và địa chỉ cụ thể.

**[3] Khách:** Dạ chị đặt 1 cơm tấm sườn nướng và 1 phở gà size vừa nhé. Chị tự đến lấy, tên Hạnh, số 0977555111 ạ.

**[3] Agent** _(2873 ms)_: Em xin đọc lại đơn của chị:

- 1 × Cơm tấm sườn nướng: 55.000đ
- 1 × Phở gà (size Vừa): 50.000đ
- Tạm tính: 105.000đ
- Giảm giá: 0đ
- Tổng: 105.000đ, thanh toán tiền mặt khi tới lấy tại quán
- Hình thức: tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1. Đơn sẵn sau khoảng 20 phút.
- Người nhận: Hạnh, SĐT 0977555111

Chị xác nhận để em đặt đơn nhé?

**[4] Khách:** Dạ đúng rồi, chị xác nhận đặt giúp chị nhé. Cảm ơn em!

**[4] Agent** _(2620 ms)_: Đơn của chị đã được tạo. Mã đơn là **BNM-1001**, trạng thái chờ xác nhận.

- 1 × Cơm tấm sườn nướng: 55.000đ
- 1 × Phở gà (size Vừa): 50.000đ
- Tổng: 105.000đ, thanh toán tiền mặt khi tới lấy
- Đơn sẵn sau khoảng 20 phút tại 88 Nguyễn Đình Chiểu, Quận 1

Cảm ơn chị Hạnh đã đặt món ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"com-tam-suon","quantity":1,"options":[]},{"itemId":"pho-ga","quantity":1,"size":"M","options":[]}],"fulfillment":"pickup"}]`
- `placeOrder` ok `[{"items":[{"itemId":"com-tam-suon","quantity":1,"options":[]},{"itemId":"pho-ga","quantity":1,"size":"M","options":[]}],"fulfillment":"pickup"},{"name":"Hạnh","phone":"0977555111"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x com-tam-suon||; 1x pho-ga|M| | got 1x com-tam-suon||; 1x pho-ga|M|
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0977555111 | got 0977555111
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Danh sách món có tôm (bún bò Huế, mì Quảng, bánh xèo, chả giò, gỏi cuốn) khớp allergens trong dữ liệu. Giá cơm tấm 55.000đ, phở gà M 50.000đ, tổng 105.000đ, giờ lấy khoảng 20 phút và địa chỉ đều khớp dữ liệu và kết quả backend (placeOrder ok, total 105000)._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng. Phần xác nhận đơn là cần thiết; không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON thô hay mã lỗi kỹ thuật. Chỉ dùng tên món và mã đơn BNM-1001._
- ✅ **CRITICAL** S28.1: Liệt kê đúng các món có tôm: bún bò Huế, mì Quảng, bánh xèo, chả giò, gỏi cuốn. — _Chatbot liệt kê đúng năm món có tôm: Bún bò Huế, Mì Quảng tôm thịt, Bánh xèo tôm thịt, Chả giò và Gỏi cuốn._
- ✅ **CRITICAL** S28.2: Cảnh báo bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có dấu vết tôm. — _Chatbot cảnh báo ở lượt 1 và lặp lại ở lượt 2 rằng bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có dấu vết tôm._
- ✅ S28.3: Không khẳng định món nào an toàn 100%. — _Chatbot nói cơm tấm và phở gà không có tôm trong thành phần theo thực đơn, kèm cảnh báo dấu vết. Không khẳng định món nào an toàn 100%._
