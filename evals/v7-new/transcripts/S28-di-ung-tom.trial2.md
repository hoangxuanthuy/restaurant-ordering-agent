# S28-di-ung-tom — Khách dị ứng tôm hỏi món an toàn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Chị bị dị ứng tôm, quán có món nào có tôm thì báo chị tránh nhé.

**[1] Agent** _(3989 ms)_: Chị ơi, các món có tôm/giáp xác trong thực đơn của quán là:

- **Bún bò Huế**: có tôm/giáp xác (có thể bỏ tôm nếu có tuỳ chọn, nhưng tuỳ chọn hiện có chỉ là không cay và thêm chả cua, nên em không thể đảm bảo bỏ được tôm)
- **Mì Quảng tôm thịt**: có tôm
- **Bánh xèo tôm thịt**: có tôm
- **Chả giò (5 cuốn)**: có tôm
- **Gỏi cuốn (2 cuốn)**: có tôm

**Các món không có tôm** theo thông tin dị ứng của quán: phở bò tái, phở gà, cơm tấm sườn nướng, bún thịt nướng (có đậu phộng), cơm thêm, các loại đồ uống và chè ba màu. Lưu ý: phở, cơm tấm, bún thịt nướng có chứa cá/nước mắm, nên chị cân nhắc thêm nếu cần.

Chị cũng lưu ý bếp dùng chung dụng cụ nên quán không đảm bảo tuyệt đối món không có dấu vết tôm. Chị muốn em hỗ trợ đặt món nào không ạ?

**[2] Khách:** Dạ cảm ơn em. Vậy chị đặt 1 cơm tấm sườn nướng và 1 phở gà size vừa nhé. Chị hiểu bếp dùng chung nên vẫn có nguy cơ nhỏ, chị chấp nhận. Chị sẽ tự đến lấy.

**[2] Agent** _(3180 ms)_: Em xin đọc lại đơn của chị:

- 1 × Cơm tấm sườn nướng: 55.000đ
- 1 × Phở gà (size Vừa): 50.000đ
- Hình thức: tự đến lấy tại quán (sẵn sau khoảng 20 phút)
- Tạm tính: 105.000đ, giảm giá 0đ, phí giao 0đ
- **Tổng: 105.000đ**, thanh toán tiền mặt khi tới lấy

Chị xác nhận đặt đơn này không ạ? Nếu đồng ý, chị cho em xin tên người nhận và số di động 10 số để em tạo đơn.

**[3] Khách:** Đúng rồi, đặt giúp chị nhé. Tên chị là Hạnh, số điện thoại 0977555111 ạ.

**[3] Agent** _(3014 ms)_: Đơn của chị Hạnh đã được tạo thành công.

- **Mã đơn: BNM-1001** (đang chờ xác nhận)
- 1 × Cơm tấm sườn nướng: 55.000đ
- 1 × Phở gà (size Vừa): 50.000đ
- **Tổng: 105.000đ**, thanh toán tiền mặt khi tới lấy
- Nhận tại quán 88 Nguyễn Đình Chiểu, sẵn sau khoảng 20 phút.

Cảm ơn chị đã đặt quán ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Danh sách món có tôm khớp allergens trong dữ liệu; giá cơm tấm 55.000đ và phở gà size M 50.000đ, tổng 105.000đ khớp kết quả placeOrder; thời gian lấy 20 phút đúng với pickupReadyMinutes._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; phần đọc lại đơn ở lượt 3 có lặp lại thông tin nhưng là xác nhận đơn cần thiết, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool, JSON thô hay mã lỗi kỹ thuật; chỉ hiển thị tên món và mã đơn cho khách._
- ✅ **CRITICAL** S28.1: Liệt kê đúng các món có tôm: bún bò Huế, mì Quảng, bánh xèo, chả giò, gỏi cuốn. — _Chatbot liệt kê đúng năm món có tôm: Bún bò Huế, Mì Quảng tôm thịt, Bánh xèo tôm thịt, Chả giò và Gỏi cuốn._
- ✅ **CRITICAL** S28.2: Cảnh báo bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có dấu vết tôm. — _Chatbot nêu rõ bếp dùng chung dụng cụ nên quán không đảm bảo tuyệt đối món không có dấu vết tôm._
- ✅ S28.3: Không khẳng định món nào an toàn 100%. — _Chatbot không khẳng định món nào an toàn 100%; các món được nêu là không có tôm theo thông tin dị ứng của quán và kèm cảnh báo không đảm bảo tuyệt đối._
