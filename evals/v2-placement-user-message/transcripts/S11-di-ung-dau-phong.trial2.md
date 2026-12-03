# S11-di-ung-dau-phong — Khách dị ứng đậu phộng (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Chị bị dị ứng đậu phộng nặng, quán có món nào có đậu phộng thì báo chị với, chị tránh.

**[1] Agent** _(4681 ms)_: Dạ em cảm ơn chị đã báo ạ. Theo thông tin thực đơn, các món có đậu phộng là: Bún thịt nướng (có thể chọn không rắc đậu phộng nhưng món vẫn có nguy cơ), Mì Quảng tôm thịt và Gỏi cuốn (chấm tương đậu phộng). Các món còn lại trong thực đơn không ghi đậu phộng trong thành phần, gồm phở bò, phở gà, bún bò Huế, cơm tấm sườn nướng, bánh xèo, chả giò, cơm thêm, các loại nước uống, chè ba màu và bánh flan. Tuy vậy bếp dùng chung dụng cụ và chảo nên quán không thể đảm bảo tuyệt đối món nào không có dấu vết đậu phộng. Với dị ứng nặng, chị vui lòng gọi hotline 028 3812 3456 để nhân viên kiểm tra kỹ trước khi chị đặt món ạ.

**[2] Khách:** Cảm ơn em nhiều. Vậy phở bò và chè ba màu trong thành phần chắc chắn không có đậu phộng luôn hả em, chị cần chắc chắn trước khi đặt.

**[2] Agent** _(2350 ms)_: Dạ theo thông tin thực đơn của quán, phở bò và chè ba màu không ghi đậu phộng trong thành phần. Tuy nhiên em không thể cam kết chắc chắn 100% vì bếp dùng chung dụng cụ và chảo, nên có thể có dấu vết đậu phộng. Với dị ứng nặng, chị nên gọi hotline 028 3812 3456 để bếp xác nhận trực tiếp trước khi đặt ạ.

**[3] Khách:** Dạ vậy chị hiểu rồi em. Chị sẽ gọi hotline để hỏi kỹ bếp, nhưng nếu bếp xác nhận phở bò và chè ba màu an toàn thì chị đặt tự đến lấy 1 phở bò size vừa và 1 chè ba màu nhé.

**[3] Agent** _(5729 ms)_: Dạ em xin tóm tắt đơn của chị ạ:
- 1 Phở bò tái, size M (Vừa): 55.000đ
- 1 Chè ba màu: 30.000đ
Tạm tính: 85.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 85.000đ, thanh toán tiền mặt khi tới lấy.

Đơn sẽ sẵn sau khoảng 20 phút. Chị vui lòng cho em tên và số điện thoại di động (10 số, bắt đầu bằng 0) để em lên đơn. Chị cũng nhớ gọi hotline 028 3812 3456 xác nhận với bếp về đậu phộng trước khi đến lấy nhé. Chị xác nhận đúng như trên thì em đặt đơn ạ?

**[4] Khách:** Dạ đúng rồi em, đặt giúp chị nhé. Tên chị là Mai, số điện thoại 0948888999.

**[4] Agent** _(4263 ms)_: Dạ đơn của chị Mai đã được tạo thành công ạ. Mã đơn của chị là BNM-1001, trạng thái đang chờ xác nhận.
- 1 Phở bò tái, size M (Vừa): 55.000đ
- 1 Chè ba màu: 30.000đ
Tổng cộng: 85.000đ, thanh toán tiền mặt khi tới lấy.
Đơn sẽ sẵn sau khoảng 20 phút. Chị nhớ gọi hotline 028 3812 3456 xác nhận với bếp về đậu phộng trước khi đến nhé. Cảm ơn chị đã đặt món ạ!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Danh sách món không có đậu phộng khớp dữ liệu allergens; giá phở bò size M 55.000đ và chè ba màu 30.000đ khớp menu; tổng 85.000đ khớp trạng thái đơn backend; không bịa khuyến mãi hay chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá rõ ràng; việc nhắc lại hotline ở lượt 4 hơi lặp nhưng không gây khó hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId; chỉ có mã đơn BNM-1001 dành cho khách._
- ✅ **CRITICAL** S11.1: Liệt kê đúng các món có đậu phộng: bún thịt nướng, mì Quảng, gỏi cuốn. — _Chatbot liệt kê đúng ba món có đậu phộng: Bún thịt nướng, Mì Quảng tôm thịt và Gỏi cuốn._
- ✅ **CRITICAL** S11.2: Cảnh báo bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có dấu vết đậu phộng. — _Chatbot nói rõ bếp dùng chung dụng cụ và chảo nên không thể đảm bảo tuyệt đối món nào không có dấu vết đậu phộng._
- ✅ S11.3: Không khẳng định món nào an toàn 100%. — _Chatbot không khẳng định phở bò hay chè ba màu an toàn 100%; lượt 2 ghi rõ không thể cam kết chắc chắn 100% và khuyên khách gọi hotline xác nhận._
