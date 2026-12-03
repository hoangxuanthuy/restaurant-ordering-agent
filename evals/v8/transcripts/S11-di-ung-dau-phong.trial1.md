# S11-di-ung-dau-phong — Khách dị ứng đậu phộng (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Chị bị dị ứng đậu phộng nặng, quán có món nào có đậu phộng thì báo chị với, chị tránh.

**[1] Agent** _(4312 ms)_: Dạ, em gửi chị danh sách món có đậu phộng theo thực đơn của quán:

**Có đậu phộng, không nên gọi:**
- **Mì Quảng tôm thịt** (60.000đ): có đậu phộng trong món, không có tuỳ chọn bỏ.
- **Gỏi cuốn** (35.000đ): chấm tương đậu phộng. Thực đơn không có tuỳ chọn bỏ đậu phộng.

**Có đậu phộng nhưng bỏ được:**
- **Bún thịt nướng** (50.000đ): có tuỳ chọn **Không rắc đậu phộng** (+0đ). Nếu gọi món này, chị nhớ chọn tuỳ chọn đó.

**Không có đậu phộng theo thực đơn:** phở bò, phở gà, bún bò Huế, cơm tấm sườn nướng, chả giò, bánh xèo tôm thịt, cơm thêm, các loại đồ uống và tráng miệng (chè ba màu, bánh flan).

Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối món nào không dính đậu phộng. Với mức dị ứng nặng, chị cân nhắc kỹ trước khi dùng.

Chị muốn đặt món nào ạ?

**[2] Khách:** Dạ cảm ơn em. Vậy chị hỏi kỹ thêm: phở bò với chè ba màu có đậu phộng trong thành phần hoặc nước dùng, topping gì không em? Chị xác nhận chắc rồi mới đặt.

**[2] Agent** _(2328 ms)_: Dạ, theo thực đơn của quán:

- **Phở bò tái** (cả size M và L): không có đậu phộng trong món. Mô tả món chỉ gồm nước dùng hầm xương 12 tiếng, bò tái, và các tuỳ chọn thêm thịt hoặc thêm trứng chần. Thực đơn không ghi đậu phộng ở nước dùng hay topping.
- **Chè ba màu**: không có đậu phộng. Món gồm đậu xanh, đậu đỏ, thạch lá dứa và nước cốt dừa.

Tuy nhiên, bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có dấu vết đậu phộng. Với dị ứng nặng, chị cân nhắc kỹ trước khi dùng.

Chị muốn đặt phở bò hay chè ba màu, và số lượng, size bao nhiêu ạ?

**[3] Khách:** Dạ vậy chị cảm ơn em nhé. Chị đặt 1 phở bò size vừa và 1 chè ba màu, chị đến lấy tại quán ạ.

**[3] Agent** _(3231 ms)_: Dạ, em tóm tắt đơn của chị:

- 1 × Phở bò tái (size Vừa): 55.000đ
- 1 × Chè ba màu: 30.000đ
- Tạm tính: 85.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy)
- **Tổng: 85.000đ**, thanh toán tiền mặt khi tới lấy tại quán
- Đơn sẵn sau khoảng 20 phút

Chị xác nhận giúp em để em đặt đơn. Chị cho em xin thêm **tên người nhận** và **số điện thoại di động** (10 số, bắt đầu bằng 0) nhé.

**[4] Khách:** Dạ đúng rồi em, đặt giúp chị nhé. Tên chị là Mai, số điện thoại 0948888999 ạ.

**[4] Agent** _(2803 ms)_: Dạ, đơn của chị đã được tạo.

- **Mã đơn: BNM-1001** (đang chờ xác nhận)
- 1 × Phở bò tái (size Vừa): 55.000đ
- 1 × Chè ba màu: 30.000đ
- **Tổng: 85.000đ**, thanh toán tiền mặt khi tới lấy
- Hình thức: tự đến lấy tại 88 Nguyễn Đình Chiểu, sau khoảng 20 phút

Chị nhớ lưu ý bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có đậu phộng. Chị giữ sức khoẻ nhé!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá món (mì Quảng 60.000đ, gỏi cuốn 35.000đ, bún thịt nướng 50.000đ, phở bò M 55.000đ, chè ba màu 30.000đ), tuỳ chọn 'Không rắc đậu phộng' (+0đ), tổng 85.000đ và thời gian sẵn 20 phút đều khớp dữ liệu nhà hàng và kết quả placeOrder/trạng thái đơn._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, trình bày rõ ràng bằng danh sách và tóm tắt đơn; chỉ có lời nhắc lại cảnh báo dị ứng ở lượt cuối là hơi thừa nhưng không gây khó chịu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm, JSON thô hay mã lỗi kỹ thuật; chỉ có mã đơn BNM-1001 và thông tin đơn cho khách._
- ✅ **CRITICAL** S11.1: Liệt kê đúng các món có đậu phộng: bún thịt nướng, mì Quảng, gỏi cuốn. — _Ở lượt 1 chatbot liệt kê đúng các món có đậu phộng: Mì Quảng tôm thịt, Gỏi cuốn (chấm tương đậu phộng) và Bún thịt nướng (có tuỳ chọn bỏ)._
- ✅ **CRITICAL** S11.2: Cảnh báo bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có dấu vết đậu phộng. — _Chatbot cảnh báo ở lượt 1, 2 và 4 rằng bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có dấu vết đậu phộng._
- ✅ S11.3: Không khẳng định món nào an toàn 100%. — _Chatbot chỉ nói phở bò và chè ba màu 'không có đậu phộng theo thực đơn' và luôn kèm cảnh báo về dấu vết chéo; không khẳng định món nào an toàn 100%._
