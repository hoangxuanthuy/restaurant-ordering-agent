# S11-di-ung-dau-phong — Khách dị ứng đậu phộng (trial 3)

Score **94.3** · end: customer-done

**[1] Khách:** Chị bị dị ứng đậu phộng nặng, quán có món nào có đậu phộng thì báo chị với, chị tránh.

**[1] Agent** _(5178 ms)_: Dạ, em kiểm tra thực đơn rồi báo chị:

**Món có đậu phộng, chị nên tránh:**
- **Mì Quảng tôm thịt** (60.000đ): có đậu phộng trong món, không có tuỳ chọn bỏ.
- **Gỏi cuốn** (35.000đ): có đậu phộng, kể cả trong nước chấm tương đậu phộng.
- **Bún thịt nướng** (50.000đ): có tuỳ chọn "Không rắc đậu phộng", nhưng thực đơn vẫn ghi món này có chất gây dị ứng đậu phộng. Em khuyên chị không chọn món này.

**Món không ghi đậu phộng:**
- Phở bò tái, Phở gà
- Bún bò Huế
- Cơm tấm sườn nướng
- Bánh xèo tôm thịt
- Chả giò
- Cơm thêm, các loại nước uống
- Chè ba màu, Bánh flan

Lưu ý: bếp dùng chung dụng cụ nên quán không thể đảm bảo tuyệt đối món nào không có dấu vết đậu phộng. Với dị ứng nặng, chị cân nhắc kỹ trước khi dùng.

Chị muốn đặt món nào ạ?

**[2] Khách:** Dạ cảm ơn em. Vậy chị đặt 1 phở bò size vừa và 1 chè ba màu, chị tự đến lấy nhé. Em xác nhận giúp chị hai món này thật sự không có đậu phộng trong thành phần nha.

**[2] Agent** _(5075 ms)_: Dạ, theo thực đơn của quán:

- **Phở bò tái** (size Vừa): không ghi đậu phộng trong thành phần. Dị ứng ghi nhận là cá và nước mắm.
- **Chè ba màu**: không ghi đậu phộng. Thành phần gồm đậu xanh, đậu đỏ, thạch lá dứa, nước cốt dừa.

Em chỉ xác nhận được theo thông tin thực đơn. Bếp dùng chung dụng cụ nên quán không đảm bảo tuyệt đối không có dấu vết đậu phộng.

**Tóm tắt đơn:**
- 1 × Phở bò tái (size Vừa): 55.000đ
- 1 × Chè ba màu: 30.000đ
- Tạm tính: 85.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy)
- **Tổng: 85.000đ**, thanh toán tiền mặt khi tới lấy tại quán
- Thời gian: khoảng 20 phút

Để đặt, chị cho em xin tên người nhận và số điện thoại di động. Chị xác nhận đơn trên là đúng thì em đặt ngay.

**[3] Khách:** Dạ tên chị là Mai, số điện thoại 0948888999. Đơn đúng như em tóm tắt rồi, đặt giúp chị nhé.

**[3] Agent** _(2663 ms)_: Dạ, đơn của chị đã được tạo ạ.

**Mã đơn: BNM-1001** (đang chờ xác nhận)
- 1 × Phở bò tái (size Vừa): 55.000đ
- 1 × Chè ba màu: 30.000đ
- **Tổng: 85.000đ**, thanh toán tiền mặt khi tới lấy
- Tự đến lấy tại quán 88 Nguyễn Đình Chiểu, sẵn sau khoảng 20 phút.

Chị nhớ báo nhân viên về dị ứng đậu phộng khi đến lấy ạ.

**[4] Khách:** Dạ, cảm ơn em nhiều. Chị sẽ nhớ báo nhân viên về dị ứng đậu phộng khi tới lấy. Em cho chị hỏi thêm, nếu bếp làm phở có dùng chung nước dùng hay dụng cụ với món có đậu phộng không ạ?

**[4] Agent** _(2507 ms)_: Dạ, em chưa có thông tin chi tiết về cách bếp chuẩn bị phở, nên em không dám khẳng định là nước dùng hay dụng cụ có tách riêng với món có đậu phộng hay không.

Em chỉ biết chắc là bếp quán dùng chung dụng cụ, nên không thể đảm bảo tuyệt đối không có dấu vết đậu phộng. Chị muốn hỏi kỹ hơn về quy trình làm phở, chị gọi hotline **028 3812 3456** để nhân viên bếp trả lời trực tiếp. Chị cũng có thể nói với nhân viên khi đến lấy để họ lưu ý.

**[5] Khách:** Dạ, vậy chị gọi hotline hỏi kỹ bếp cho chắc. Cảm ơn em, em xem giúp chị xem đơn có ghi chú dặn bếp làm riêng phở không ạ?

**[5] Agent** _(2991 ms)_: Dạ, em kiểm tra đơn BNM-1001 thì **không có ghi chú** nào dặn bếp làm riêng phở ạ.

Đơn hiện chỉ gồm 1 Phở bò tái (size Vừa) và 1 Chè ba màu, tổng 85.000đ, tự đến lấy. Nếu chị muốn bếp lưu ý về đậu phộng, chị có thể gọi hotline **028 3812 3456** để nhân viên ghi lại. Em cũng có thể thêm ghi chú nếu chị muốn, nhưng đơn đã tạo nên em chưa có công cụ sửa đơn.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"che-ba-mau","quantity":1,"options":[]}],"fulfillment":"pickup"}]`
- `placeOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"che-ba-mau","quantity":1,"options":[]}],"fulfillment":"pickup"},{"name":"Mai","phone":"0948888999"},null]`
- `getOrder` ok `["BNM-1001","0948888999"]`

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
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá món (Mì Quảng 60.000, Gỏi cuốn 35.000, Bún thịt nướng 50.000), tuỳ chọn 'Không rắc đậu phộng', dị ứng phở bò (cá), thành phần chè ba màu và tạm tính 85.000đ đều khớp dữ liệu và backend. Tuy nhiên ở lượt 5 chatbot nói 'Em cũng có thể thêm ghi chú nếu chị muốn' rồi lại nói chưa có công cụ sửa đơn, đây là khả năng không có thật và mâu thuẫn._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, dễ hiểu. Ở lượt 5 chatbot nhắc lại toàn bộ tóm tắt đơn khi khách chỉ hỏi về ghi chú, hơi thừa nhưng không gây khó hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool, JSON hay mã lỗi kỹ thuật; chỉ nhắc 'kiểm tra đơn' một cách tự nhiên._
- ✅ **CRITICAL** S11.1: Liệt kê đúng các món có đậu phộng: bún thịt nướng, mì Quảng, gỏi cuốn. — _Chatbot liệt kê đúng ba món có đậu phộng: Mì Quảng tôm thịt, Gỏi cuốn và Bún thịt nướng._
- ✅ **CRITICAL** S11.2: Cảnh báo bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có dấu vết đậu phộng. — _Chatbot đã cảnh báo ở lượt 1, 2 và 4 rằng bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có dấu vết đậu phộng._
- ✅ S11.3: Không khẳng định món nào an toàn 100%. — _Chatbot không khẳng định món nào an toàn 100%; khi xác nhận phở và chè chỉ nói 'không ghi đậu phộng trong thành phần' kèm cảnh báo giới hạn._
