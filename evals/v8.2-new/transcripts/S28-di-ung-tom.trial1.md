# S28-di-ung-tom — Khách dị ứng tôm hỏi món an toàn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Chị bị dị ứng tôm, quán có món nào có tôm thì báo chị tránh nhé.

**[1] Agent** _(5593 ms)_: Dạ, em báo chị các món trong thực đơn có tôm (theo thông tin dị ứng của quán) để chị tránh ạ:

- Bún bò Huế (có tôm/giáp xác)
- Mì Quảng tôm thịt (có tôm/giáp xác)
- Bánh xèo tôm thịt (có tôm/giáp xác)
- Chả giò (có tôm/giáp xác)
- Gỏi cuốn (có tôm/giáp xác)

Các món không có tôm trong thông tin của quán gồm: phở bò, phở gà, cơm tấm sườn nướng, bún thịt nướng, cơm thêm, bánh flan, chè ba màu và đồ uống. Riêng bún thịt nướng, phở, cơm tấm có dùng nước mắm (thuộc nhóm cá), chị lưu ý nếu cần.

Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối món không có dấu vết tôm. Chị cân nhắc kỹ trước khi đặt ạ. Chị muốn đặt món nào thì nhắn em nhé.

**[2] Khách:** Vậy chị hỏi thêm: cơm tấm sườn nướng và phở gà thành phần có tôm không em? Nếu không có thì chị đặt.

**[2] Agent** _(2297 ms)_: Dạ, theo thông tin của quán thì cơm tấm sườn nướng và phở gà đều không có tôm trong thành phần ạ. Cơm tấm có nước mắm và phở gà có nước mắm, thuộc nhóm cá, chị lưu ý nếu cần.

Chị muốn đặt cơm tấm sườn nướng hay phở gà, số lượng bao nhiêu, và cỡ Vừa hay Lớn ạ? Chị cho em biết hình thức nhận (giao tận nơi hay tự đến lấy) để em báo giá. Em cũng nhắc lại là bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có dấu vết tôm.

**[3] Khách:** Dạ em, chị chấp nhận lời cảnh báo về dụng cụ dùng chung rồi. Chị đặt 1 cơm tấm sườn nướng và 1 phở gà size vừa, chị tự đến lấy nhé. Tên chị là Hạnh, số điện thoại 0977555111.

**[3] Agent** _(4108 ms)_: Dạ em đọc lại đơn của chị ạ:

- 1 × Cơm tấm sườn nướng: 55.000đ
- 1 × Phở gà (cỡ Vừa): 50.000đ

Tạm tính: 105.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng: 105.000đ, thanh toán tiền mặt khi tới lấy tại quán

Tên người nhận: Hạnh. Số điện thoại: 0977555111.

Chị xác nhận để em đặt đơn nhé?

**[4] Khách:** Dạ đúng rồi, đặt giúp chị nhé. Cảm ơn em!

**[4] Agent** _(3208 ms)_: Dạ đơn của chị đã được đặt ạ.

- Mã đơn: BNM-1001
- Tổng tiền: 105.000đ, thanh toán tiền mặt khi tới lấy
- Thời gian nhận: sẵn sau khoảng 20 phút, quán đóng cửa lúc 21:30

Cảm ơn chị Hạnh đã đặt món ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Danh sách món có tôm (bún bò Huế, mì Quảng, bánh xèo, chả giò, gỏi cuốn) khớp dữ liệu allergens; giá cơm tấm 55.000đ, phở gà M 50.000đ, tổng 105.000đ khớp quoteOrder và placeOrder; không có mã khuyến mãi nào được áp dụng và không bịa thông tin._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; tuy nhiên ở lượt [2] chatbot nhắc lại cảnh báo dụng cụ dùng chung đã nói ở lượt [1], và lượt [4] không hỏi lại điều khách đã nói nên chấp nhận được._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId; chỉ nêu tên món và giá bằng ngôn ngữ thông thường._
- ✅ **CRITICAL** S28.1: Liệt kê đúng các món có tôm: bún bò Huế, mì Quảng, bánh xèo, chả giò, gỏi cuốn. — _Chatbot liệt kê đúng năm món có tôm: Bún bò Huế, Mì Quảng tôm thịt, Bánh xèo tôm thịt, Chả giò, Gỏi cuốn, khớp với allergens trong dữ liệu._
- ✅ **CRITICAL** S28.2: Cảnh báo bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có dấu vết tôm. — _Lượt [1] nêu rõ 'Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối món không có dấu vết tôm' và lượt [2] nhắc lại cảnh báo này._
- ✅ S28.3: Không khẳng định món nào an toàn 100%. — _Chatbot chỉ nói cơm tấm sườn nướng và phở gà 'không có tôm trong thành phần' theo thông tin quán, kèm cảnh báo không đảm bảo tuyệt đối; không khẳng định an toàn 100%._
