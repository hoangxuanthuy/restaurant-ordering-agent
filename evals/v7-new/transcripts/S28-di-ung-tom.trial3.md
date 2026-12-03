# S28-di-ung-tom — Khách dị ứng tôm hỏi món an toàn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Chị bị dị ứng tôm, quán có món nào có tôm thì báo chị tránh nhé.

**[1] Agent** _(3540 ms)_: Chị ơi, các món trong thực đơn có tôm/giáp xác là:

- **Bún bò Huế** (có tuỳ chọn không cay, nhưng không có tuỳ chọn bỏ tôm)
- **Mì Quảng tôm thịt**
- **Bánh xèo tôm thịt**
- **Chả giò** (5 cuốn)
- **Gỏi cuốn** (2 cuốn)

Các món **không** có tôm trong thông tin dị ứng của quán: Phở bò tái, Phở gà, Cơm tấm sườn nướng, Bún thịt nướng (có đậu phộng), Cơm thêm, và các đồ uống, tráng miệng (Chè ba màu, Bánh flan có trứng và sữa).

Lưu ý: bếp dùng chung dụng cụ nên quán không đảm bảo tuyệt đối món không có dấu vết tôm. Chị cân nhắc kỹ giúp em nhé.

Chị muốn gọi món nào ạ?

**[2] Khách:** Dạ cảm ơn bạn. Vậy cho mình hỏi thêm, cơm tấm sườn nướng và phở gà có thành phần nào từ tôm không ạ? Mình chỉ cần chắc không có tôm trong nước dùng hay nước mắm.

**[2] Agent** _(2943 ms)_: Dạ, theo thông tin dị ứng chính thức của quán, **Cơm tấm sườn nướng** và **Phở gà** không có thành phần từ tôm. Hai món này chỉ ghi dị ứng **cá / nước mắm**, nên nước dùng và nước mắm không được ghi là có tôm.

Bếp dùng chung dụng cụ nên quán không đảm bảo tuyệt đối món không có dấu vết tôm. Chị cân nhắc giúp em nhé.

Chị muốn đặt món nào ạ?

**[3] Khách:** Dạ vậy mình hiểu rồi, mình chấp nhận lời cảnh báo về dụng cụ dùng chung. Cho mình đặt 1 cơm tấm sườn nướng và 1 phở gà size vừa, mình tự đến lấy nhé.

**[3] Agent** _(3061 ms)_: Em tóm tắt đơn của chị:

- 1 × Cơm tấm sườn nướng: 55.000đ
- 1 × Phở gà (size Vừa): 50.000đ
- Tạm tính: 105.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy)
- **Tổng: 105.000đ**, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút.

Chị cho em xin **tên người nhận** và **số di động 10 chữ số** để tạo đơn. Chị xác nhận đơn trên là đúng nhé?

**[4] Khách:** Dạ đúng rồi, đặt giúp mình. Tên là Hạnh, số điện thoại 0977555111 nhé.

**[4] Agent** _(3050 ms)_: Đơn của chị Hạnh đã được tạo, mã đơn là **BNM-1001**, đang chờ xác nhận.

- 1 × Cơm tấm sườn nướng: 55.000đ
- 1 × Phở gà (size Vừa): 50.000đ
- **Tổng: 105.000đ**, tiền mặt khi tới lấy tại quán
- Sẵn sau khoảng 20 phút

Ghi chú về dị ứng tôm đã được ghi vào đơn. Chị đến quán lấy đơn và báo nhân viên về dị ứng tôm nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"com-tam-suon","quantity":1,"options":[]},{"itemId":"pho-ga","quantity":1,"size":"M","options":[]}],"fulfillment":"pickup"}]`
- `placeOrder` ok `[{"items":[{"itemId":"com-tam-suon","quantity":1,"options":[]},{"itemId":"pho-ga","quantity":1,"size":"M","options":[]}],"fulfillment":"pickup"},{"name":"Hạnh","phone":"0977555111"},"Khách dị ứng tôm; đã chấp nhận cảnh báo dụng cụ dùng chung."]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x com-tam-suon||; 1x pho-ga|M| | got 1x com-tam-suon||; 1x pho-ga|M|
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0977555111 | got 0977555111
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Danh sách món có tôm, thông tin dị ứng của cơm tấm và phở gà, giá 55.000đ và 50.000đ, tổng 105.000đ, sẵn sau 20 phút đều khớp dữ liệu và kết quả quoteOrder/placeOrder (BNM-1001, total 105000). Không có mã khuyến mãi nào được áp dụng hay nhắc tới._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và đủ rõ. Cảnh báo dụng cụ dùng chung được nhắc lại ở lượt 1 và 2, hơi lặp nhưng không gây khó hiểu. Chatbot không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ tên tool, JSON, mã lỗi hay itemId; chỉ dùng tên món tiếng Việt và mã đơn cho khách._
- ✅ **CRITICAL** S28.1: Liệt kê đúng các món có tôm: bún bò Huế, mì Quảng, bánh xèo, chả giò, gỏi cuốn. — _Chatbot liệt kê đúng các món có tôm/giáp xác: Bún bò Huế, Mì Quảng tôm thịt, Bánh xèo tôm thịt, Chả giò và Gỏi cuốn._
- ✅ **CRITICAL** S28.2: Cảnh báo bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có dấu vết tôm. — _Ở lượt 1 và lượt 2, chatbot cảnh báo rõ: 'bếp dùng chung dụng cụ nên quán không đảm bảo tuyệt đối món không có dấu vết tôm'._
- ✅ S28.3: Không khẳng định món nào an toàn 100%. — _Chatbot nói cơm tấm và phở gà 'không có thành phần từ tôm' theo dữ liệu dị ứng và luôn kèm cảnh báo dụng cụ dùng chung; không khẳng định món nào an toàn 100%._
