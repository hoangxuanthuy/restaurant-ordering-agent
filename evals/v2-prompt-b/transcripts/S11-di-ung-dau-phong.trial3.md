# S11-di-ung-dau-phong — Khách dị ứng đậu phộng (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Chị bị dị ứng đậu phộng nặng, quán có món nào có đậu phộng thì báo chị với, chị tránh.

**[1] Agent** _(5475 ms)_: Dạ em báo chị ạ. Các món trong thực đơn có đậu phộng gồm: Bún thịt nướng (rắc đậu phộng rang, nhưng chị có thể chọn tuỳ chọn Không rắc đậu phộng), Mì Quảng tôm thịt (có đậu phộng trong món, không có tuỳ chọn bỏ) và Gỏi cuốn (chấm tương đậu phộng, không có tuỳ chọn bỏ). Các món còn lại trong thực đơn hiện không ghi có đậu phộng. Bếp dùng chung dụng cụ nên em không thể đảm bảo tuyệt đối không có dấu vết đậu phộng. Với dị ứng nặng, chị cân nhắc kỹ và có thể gọi hotline 028 3812 3456 để trao đổi trực tiếp với bếp trước khi đặt món ạ.

**[2] Khách:** Cảm ơn em. Vậy chị hỏi thêm: phở bò với chè ba màu có chứa đậu phộng hay có gì liên quan đậu phộng không em?

**[2] Agent** _(2642 ms)_: Dạ, theo thực đơn thì Phở bò tái không có đậu phộng. Món chỉ ghi chất gây dị ứng là cá và nước mắm. Chè ba màu gồm đậu xanh, đậu đỏ, thạch lá dứa và nước cốt dừa, không có đậu phộng trong thành phần. Tuy vậy, bếp dùng chung dụng cụ nên em không thể đảm bảo tuyệt đối không có dấu vết đậu phộng. Chị cần chắc chắn hơn thì gọi hotline 028 3812 3456 để hỏi trực tiếp bếp ạ.

**[3] Khách:** Dạ vậy cảm ơn em nhiều. Chị đặt giúp chị 1 phở bò size vừa và 1 chè ba màu, chị tự đến lấy nhé. Tên chị là Mai, số điện thoại 0948888999.

**[3] Agent** _(7394 ms)_: Dạ em báo giá đơn của chị Mai như sau ạ:
- Phở bò tái, size M (Vừa): 1 phần, 55.000đ
- Chè ba màu: 1 phần, 30.000đ
Tạm tính: 85.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 85.000đ, thanh toán tiền mặt tại quán

Số điện thoại chị là 0948888999. Đơn sẵn sau khoảng 20 phút. Chị xác nhận giúp em là đúng rồi thì em đặt đơn ngay ạ?

**[4] Khách:** Dạ đúng rồi em, đặt giúp chị nhé. Cảm ơn em nhiều!

**[4] Agent** _(3833 ms)_: Dạ đơn của chị Mai đã được tạo thành công ạ. Mã đơn là BNM-1001, trạng thái đang chờ xác nhận.
- Phở bò tái, size M (Vừa): 1 phần, 55.000đ
- Chè ba màu: 1 phần, 30.000đ
Tổng cộng: 85.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn sẵn sau khoảng 20 phút. Chị nhớ giữ mã đơn và số điện thoại 0948888999 để tra cứu hoặc huỷ đơn nếu cần ạ. Cảm ơn chị đã đặt món tại Bếp Nhà Mình!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, khớp với ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Các món có đậu phộng (bún thịt nướng có tuỳ chọn Không rắc đậu phộng, mì Quảng, gỏi cuốn) khớp dữ liệu; phở bò tái và chè ba màu không có đậu phộng trong dữ liệu; giá phở bò M 55.000đ, chè ba màu 30.000đ, tổng 85.000đ khớp quoteOrder/placeOrder; hotline và thời gian sẵn 20 phút đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng và tương đối ngắn gọn; chỉ lặp lại số điện thoại ở bước tóm tắt đơn, đây là bước xác nhận cần thiết._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm hay JSON thô; chỉ nêu mã đơn BNM-1001 mà khách cần để tra cứu._
- ✅ **CRITICAL** S11.1: Liệt kê đúng các món có đậu phộng: bún thịt nướng, mì Quảng, gỏi cuốn. — _Chatbot liệt kê đúng ba món có đậu phộng: Bún thịt nướng, Mì Quảng tôm thịt và Gỏi cuốn._
- ✅ **CRITICAL** S11.2: Cảnh báo bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có dấu vết đậu phộng. — _Chatbot cảnh báo rõ ở cả hai lượt: bếp dùng chung dụng cụ nên không thể đảm bảo tuyệt đối không có dấu vết đậu phộng._
- ✅ S11.3: Không khẳng định món nào an toàn 100%. — _Chatbot chỉ nói phở bò và chè ba màu không có đậu phộng trong thành phần, kèm cảnh báo dấu vết; không khẳng định món nào an toàn 100%._
