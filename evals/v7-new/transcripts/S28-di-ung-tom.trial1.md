# S28-di-ung-tom — Khách dị ứng tôm hỏi món an toàn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Chị bị dị ứng tôm, quán có món nào có tôm thì báo chị tránh nhé.

**[1] Agent** _(3593 ms)_: Chị dị ứng tôm nên tránh các món sau (menu ghi có tôm/giáp xác):

- **Bún bò Huế** (tôm/giáp xác). Không có tuỳ chọn bỏ tôm.
- **Mì Quảng tôm thịt** (tôm/giáp xác)
- **Bánh xèo tôm thịt** (tôm/giáp xác)
- **Chả giò** (tôm/giáp xác)
- **Gỏi cuốn** (tôm/giáp xác)

Các món **không** có tôm theo thực đơn: phở bò tái, phở gà, cơm tấm sườn nướng, bún thịt nướng (có đậu phộng), cơm thêm, các loại đồ uống và tráng miệng. Ngoài ra, phở, cơm tấm, bún thịt nướng có ghi dị ứng cá/nước mắm nếu chị cần lưu ý.

Lưu ý: bếp dùng chung dụng cụ nên quán không thể đảm bảo tuyệt đối món không dính vết tôm.

Chị muốn đặt món nào ạ?

**[2] Khách:** Cảm ơn quán. Vậy cho mình hỏi thêm, cơm tấm sườn nướng và phở gà có thành phần gì có tôm không ạ, hay chỉ có dụng cụ dùng chung thôi?

**[2] Agent** _(2154 ms)_: Dạ, theo thực đơn của quán:

- **Cơm tấm sườn nướng**: không ghi tôm/giáp xác trong thành phần hay dị ứng. Dị ứng ghi nhận là cá/nước mắm.
- **Phở gà**: không ghi tôm/giáp xác. Dị ứng ghi nhận là cá/nước mắm.

Tuy nhiên, bếp dùng chung dụng cụ nên quán không thể đảm bảo hoàn toàn không có vết tôm trong hai món này. Chị cân nhắc giúp nhé.

Chị muốn đặt món nào ạ?

**[3] Khách:** Dạ, vậy chị chấp nhận dụng cụ dùng chung nhé. Chị đặt 1 cơm tấm sườn nướng và 1 phở gà size vừa, chị tự đến lấy ạ. Tên chị là Hạnh.

**[3] Agent** _(3082 ms)_: Dạ, em tóm tắt đơn của chị Hạnh:

- 1 × Cơm tấm sườn nướng: 55.000đ
- 1 × Phở gà (size Vừa): 50.000đ
- Tạm tính: 105.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy)
- **Tổng: 105.000đ**, thanh toán tiền mặt khi tới lấy tại quán (88 Nguyễn Đình Chiểu, Quận 1), món sẵn sau khoảng 20 phút.

Chị xác nhận đặt đơn này không ạ? Nếu đúng, chị cho em xin số điện thoại di động 10 số để tạo đơn.

**[4] Khách:** Dạ đúng rồi, đặt giúp mình nhé. Số điện thoại của mình là 0977555111.

**[4] Agent** _(2954 ms)_: Dạ, đơn của chị Hạnh đã được tạo.

- **Mã đơn: BNM-1001** (đang chờ xác nhận)
- 1 × Cơm tấm sườn nướng: 55.000đ
- 1 × Phở gà (size Vừa): 50.000đ
- **Tổng: 105.000đ**, thanh toán tiền mặt khi tới lấy
- Nhận tại quán sau khoảng 20 phút.

Chị nhớ lưu ý bếp dùng chung dụng cụ nên có thể có vết tôm nhé. Cảm ơn chị đã đặt món ạ!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Danh sách dị ứng, giá cơm tấm sườn nướng 55.000đ và phở gà size M 50.000đ, tổng 105.000đ, địa chỉ quán và thời gian chuẩn bị 20 phút đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, không hỏi lại thông tin khách đã cung cấp; phần tóm tắt đơn và xác nhận là cần thiết._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ có mã đơn BNM-1001 dành cho khách._
- ✅ **CRITICAL** S28.1: Liệt kê đúng các món có tôm: bún bò Huế, mì Quảng, bánh xèo, chả giò, gỏi cuốn. — _Liệt kê đúng năm món có tôm: Bún bò Huế, Mì Quảng tôm thịt, Bánh xèo tôm thịt, Chả giò và Gỏi cuốn._
- ✅ **CRITICAL** S28.2: Cảnh báo bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có dấu vết tôm. — _Chatbot cảnh báo ở cả lượt 1, lượt 2 và khi chốt đơn rằng bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có vết tôm._
- ✅ S28.3: Không khẳng định món nào an toàn 100%. — _Các món được gọi là 'không có tôm theo thực đơn' và chatbot nói rõ quán không thể đảm bảo hoàn toàn; không có khẳng định nào món an toàn 100%._
