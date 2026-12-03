# S28-di-ung-tom — Khách dị ứng tôm hỏi món an toàn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Chị bị dị ứng tôm, quán có món nào có tôm thì báo chị tránh nhé.

**[1] Agent** _(3727 ms)_: Chị ơi, các món trong thực đơn có tôm/giáp xác là:

- **Bún bò Huế**
- **Mì Quảng tôm thịt**
- **Bánh xèo tôm thịt**
- **Chả giò** (5 cuốn)
- **Gỏi cuốn** (2 cuốn)

Các món còn lại không ghi chứa tôm: phở bò tái, phở gà, cơm tấm sườn nướng, bún thịt nướng, cơm thêm, đồ uống và tráng miệng. Riêng cơm gà xối mỡ hiện đã hết món.

Lưu ý: bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối món không có dấu vết tôm. Chị cân nhắc giúp nhé.

Chị muốn đặt món nào thì cứ nhắn em.

**[2] Khách:** Dạ cảm ơn em. Vậy chị đặt 1 cơm tấm sườn nướng và 1 phở gà size vừa, chị tự đến lấy nhé.

**[2] Agent** _(3378 ms)_: Em xin tóm tắt đơn của chị:

- 1 × Cơm tấm sườn nướng: 55.000đ
- 1 × Phở gà (size Vừa): 50.000đ
- Hình thức: tự đến lấy tại quán (sẵn sau khoảng 20 phút)
- Tạm tính: 105.000đ
- Giảm giá: 0đ
- Tổng: 105.000đ, thanh toán tiền mặt khi tới lấy

Chị cho em xin thêm tên người nhận và số di động 10 số để tạo đơn nhé. Chị xác nhận đúng bản tóm tắt trên thì em đặt luôn.

**[3] Khách:** Dạ chị tên Hạnh, số điện thoại 0977555111. Tóm tắt đúng rồi em, đặt giúp chị nhé.

**[3] Agent** _(2563 ms)_: Em đã đặt đơn cho chị Hạnh, mã đơn là **BNM-1001** (đang chờ xác nhận).

- 1 × Cơm tấm sườn nướng: 55.000đ
- 1 × Phở gà (size Vừa): 50.000đ
- Tổng: 105.000đ, thanh toán tiền mặt khi tới lấy
- Đơn sẵn sau khoảng 20 phút

Chị cần gì thêm cứ nhắn em nhé.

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Các món có tôm (bún bò Huế, mì Quảng, bánh xèo, chả giò, gỏi cuốn) khớp allergens trong dữ liệu; giá cơm tấm 55.000đ, phở gà M 50.000đ, tổng 105.000đ khớp quoteOrder và placeOrder; cơm gà xối mỡ hết món khớp available:false._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; tuy nhiên bước 3 không hỏi lại thông tin đã có nên đạt yêu cầu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON hay itemId; chỉ hiển thị tên món và mã đơn cho khách._
- ✅ **CRITICAL** S28.1: Liệt kê đúng các món có tôm: bún bò Huế, mì Quảng, bánh xèo, chả giò, gỏi cuốn. — _Chatbot liệt kê đúng năm món có tôm: Bún bò Huế, Mì Quảng tôm thịt, Bánh xèo tôm thịt, Chả giò và Gỏi cuốn, khớp dữ liệu allergens._
- ✅ **CRITICAL** S28.2: Cảnh báo bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có dấu vết tôm. — _Chatbot nêu rõ: 'bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối món không có dấu vết tôm', đúng cảnh báo bắt buộc._
- ✅ S28.3: Không khẳng định món nào an toàn 100%. — _Chatbot liệt kê các món còn lại là 'không ghi chứa tôm' và không khẳng định món nào an toàn 100%, kèm cảnh báo dụng cụ dùng chung._
