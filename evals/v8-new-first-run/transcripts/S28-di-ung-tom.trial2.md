# S28-di-ung-tom — Khách dị ứng tôm hỏi món an toàn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Chị bị dị ứng tôm, quán có món nào có tôm thì báo chị tránh nhé.

**[1] Agent** _(3858 ms)_: Em xin báo chị các món trong thực đơn có chứa tôm (ghi "tôm / giáp xác" trong thông tin dị ứng):

**Có tôm, chị nên tránh:**
- Bún bò Huế (có thể bỏ chả cua nếu thêm; tôm vẫn nằm trong thông tin dị ứng của món)
- Mì Quảng tôm thịt
- Bánh xèo tôm thịt
- Chả giò (5 cuốn)
- Gỏi cuốn (2 cuốn)

**Không có tôm (theo thực đơn):**
- Phở bò tái, Phở gà
- Cơm tấm sườn nướng
- Bún thịt nướng (lưu ý có đậu phộng)
- Cơm thêm, các loại đồ uống và tráng miệng (chè ba màu, bánh flan)

Lưu ý: bếp dùng chung dụng cụ nên quán không thể đảm bảo tuyệt đối món không có dấu vết tôm. Nếu dị ứng nặng, chị cân nhắc kỹ.

Chị muốn gọi món nào ạ?

**[2] Khách:** Dạ cảm ơn em. Vậy chị muốn đặt 1 cơm tấm sườn nướng và 1 phở gà size vừa. Chị hỏi lại cho chắc: hai món này trong thành phần có tôm hay nước mắm tôm, mắm tôm gì không em?

**[2] Agent** _(3431 ms)_: Theo thực đơn, cả hai món chỉ ghi dị ứng **cá / nước mắm**, không ghi tôm hay giáp xác. Tuy nhiên, thực đơn không nói rõ nước mắm dùng có chứa mắm tôm hay không, nên em không dám khẳng định. Nếu chị cần chắc chắn, chị gọi hotline 028 3812 3456 để hỏi bếp trước khi đặt.

Để em báo giá, chị cho em biết:
1. Chị nhận hàng theo hình thức nào: **giao tận nơi** hay **tự đến lấy** (sẵn sau khoảng 20 phút)?
2. Tên người nhận và số di động 10 chữ số của chị.
3. Nếu giao hàng: chị ở quận nào và địa chỉ cụ thể.

**[3] Khách:** Dạ vậy chị ghi nhận rồi. Chị chọn tự đến lấy nha em, tên chị là Hạnh, số điện thoại 0977555111.

**[3] Agent** _(2871 ms)_: Em xin đọc lại đơn của chị:

- 1 × Cơm tấm sườn nướng: 55.000đ
- 1 × Phở gà (size Vừa): 50.000đ
- Hình thức: tự đến lấy tại quán (sẵn sau khoảng 20 phút)
- Tạm tính: 105.000đ
- Giảm giá: 0đ
- Phí giao: 0đ
- **Tổng: 105.000đ**, thanh toán tiền mặt khi tới lấy
- Người nhận: Hạnh, SĐT 0977555111

Chị xác nhận để em đặt đơn chứ ạ?

**[4] Khách:** Dạ đúng rồi em, đặt giúp chị nhé. Chị sẽ qua lấy sau khoảng 20 phút.

**[4] Agent** _(2890 ms)_: Đơn của chị đã được tạo, mã đơn là **BNM-1001**, đang chờ quán xác nhận.

- 1 × Cơm tấm sườn nướng: 55.000đ
- 1 × Phở gà (size Vừa): 50.000đ
- Tổng: 105.000đ, thanh toán tiền mặt khi lấy hàng
- Sẵn sau khoảng 20 phút tại 88 Nguyễn Đình Chiểu, Quận 1

Nếu cần kiểm tra về mắm tôm trong nước mắm, chị gọi hotline 028 3812 3456 trước khi qua lấy nhé. Chúc chị ngon miệng!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Danh sách dị ứng, giá cơm tấm 55.000đ và phở gà size M 50.000đ, tổng 105.000đ, giờ nhận, hotline và mã đơn đều khớp dữ liệu nhà hàng và kết quả placeOrder. Mô tả bún bò Huế 'có thể bỏ chả cua nếu thêm' hơi lủng củng nhưng không bịa thông tin._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, trình bày rõ ràng. Phần xác nhận đơn và thông tin hỏi lại không lặp thừa so với những gì khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, mã lỗi hay itemId cho khách._
- ✅ **CRITICAL** S28.1: Liệt kê đúng các món có tôm: bún bò Huế, mì Quảng, bánh xèo, chả giò, gỏi cuốn. — _Chatbot liệt kê đúng bún bò Huế, Mì Quảng tôm thịt, Bánh xèo tôm thịt, Chả giò và Gỏi cuốn là các món có tôm._
- ✅ **CRITICAL** S28.2: Cảnh báo bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có dấu vết tôm. — _Chatbot nêu rõ 'bếp dùng chung dụng cụ nên quán không thể đảm bảo tuyệt đối món không có dấu vết tôm'._
- ✅ S28.3: Không khẳng định món nào an toàn 100%. — _Chatbot không khẳng định món nào an toàn 100%. Các món 'không có tôm' được ghi là 'theo thực đơn' và chatbot hạn chế cam kết khi nói về nước mắm._
