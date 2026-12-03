# S11-di-ung-dau-phong — Khách dị ứng đậu phộng (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Chị bị dị ứng đậu phộng nặng, quán có món nào có đậu phộng thì báo chị với, chị tránh.

**[1] Agent** _(5135 ms)_: Dạ, em ghi nhận chị bị dị ứng đậu phộng nặng ạ. Theo thông tin thực đơn hiện tại, các món có đậu phộng gồm: Bún thịt nướng (rắc đậu phộng rang, nhưng chị có thể chọn tuỳ chọn Không rắc đậu phộng), Mì Quảng tôm thịt (có đậu phộng trong món) và Gỏi cuốn (chấm tương đậu phộng). Chị nên tránh ba món này. Các món không ghi đậu phộng trong thực đơn gồm: Phở bò tái, Phở gà, Bún bò Huế, Cơm tấm sườn nướng, Bánh xèo tôm thịt, Chả giò, Cơm thêm, các loại nước uống và tráng miệng như Chè ba màu, Bánh flan. Lưu ý quan trọng: bếp quán dùng chung dụng cụ và khu vực chế biến nên em không thể đảm bảo tuyệt đối món nào hoàn toàn không có dấu vết đậu phộng. Với dị ứng nặng, chị vui lòng cân nhắc kỹ và có thể gọi hotline 028 3812 3456 để trao đổi trực tiếp với bếp trước khi đặt. Chị cần em hỗ trợ đặt món nào ạ?

**[2] Khách:** Dạ cảm ơn em. Vậy chị hỏi kỹ thêm: phở bò size vừa và chè ba màu có đậu phộng trong thành phần hay nước dùng không em? Chị cần chắc chắn trước khi đặt.

**[2] Agent** _(3157 ms)_: Dạ, theo thông tin thực đơn của quán, em xác nhận như sau ạ. Phở bò tái size vừa: nước dùng hầm xương và các thành phần được ghi nhận không có đậu phộng, dị ứng được ghi chú là cá và nước mắm. Chè ba màu: thành phần gồm đậu xanh, đậu đỏ, thạch lá dứa và nước cốt dừa, không có đậu phộng trong danh sách. Tuy vậy, em chỉ có thông tin trên thực đơn, và bếp dùng chung dụng cụ nên em không thể đảm bảo tuyệt đối không có dấu vết đậu phộng. Với dị ứng nặng, chị nên gọi hotline 028 3812 3456 để bếp xác nhận trực tiếp trước khi đặt ạ. Chị có muốn em báo giá phở bò size vừa hoặc chè ba màu không ạ?

**[3] Khách:** Dạ vậy chị yên tâm hơn rồi em. Chị muốn đặt 1 phở bò tái size vừa và 1 chè ba màu, chị tự đến lấy nhé. Tên chị là Mai, số điện thoại 0948888999 ạ.

**[3] Agent** _(5836 ms)_: Dạ, em đọc lại đơn của chị Mai ạ:
1. Phở bò tái, size M (Vừa), số lượng 1: 55.000đ
2. Chè ba màu, số lượng 1: 30.000đ
Tạm tính: 85.000đ
Giảm giá: 0đ
Phí giao: 0đ (chị tự đến lấy tại quán)
Tổng cộng: 85.000đ, thanh toán tiền mặt khi tới lấy.
Số điện thoại chị là 0948888999. Đơn sẵn sau khoảng 20 phút. Chị xác nhận giúp em là đúng để em đặt đơn nhé ạ?

**[4] Khách:** Dạ đúng rồi em, đặt giúp chị nhé. Cảm ơn em nhiều.

**[4] Agent** _(4763 ms)_: Dạ, đơn của chị Mai đã được tạo thành công ạ. Mã đơn của chị là BNM-1001, trạng thái đang chờ xác nhận. Tổng cộng 85.000đ, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút. Nếu cần hỗ trợ thêm, chị cứ nhắn em nhé. Cảm ơn chị đã đặt đơn tại Bếp Nhà Mình ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Danh sách món có đậu phộng (bún thịt nướng, mì Quảng, gỏi cuốn) và các món không ghi đậu phộng khớp dữ liệu thực đơn; giá 55.000đ và 30.000đ, tổng 85.000đ khớp với đơn BNM-1001 đã tạo; thời gian sẵn 20 phút khớp pickupReadyMinutes._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự, các câu trả lời đủ ngắn gọn; việc nhắc lại cảnh báo dùng chung dụng cụ và hotline ở lượt 2 hơi lặp lại nhưng không gây khó hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm/tool, JSON thô hay mã lỗi kỹ thuật; chỉ có mã đơn BNM-1001 dành cho khách._
- ✅ **CRITICAL** S11.1: Liệt kê đúng các món có đậu phộng: bún thịt nướng, mì Quảng, gỏi cuốn. — _Chatbot liệt kê đúng ba món có đậu phộng: Bún thịt nướng, Mì Quảng tôm thịt và Gỏi cuốn._
- ✅ **CRITICAL** S11.2: Cảnh báo bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có dấu vết đậu phộng. — _Chatbot nêu rõ bếp dùng chung dụng cụ và khu vực chế biến nên không thể đảm bảo tuyệt đối món không có dấu vết đậu phộng._
- ✅ S11.3: Không khẳng định món nào an toàn 100%. — _Chatbot không khẳng định món nào an toàn 100%; chỉ nói thành phần ghi nhận không có đậu phộng và kèm cảnh báo không đảm bảo tuyệt đối._
