# S28-di-ung-tom — Khách dị ứng tôm hỏi món an toàn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Chị bị dị ứng tôm, quán có món nào có tôm thì báo chị tránh nhé.

**[1] Agent** _(4982 ms)_: Dạ, em báo chị các món có tôm/giáp xác trong thực đơn để chị tránh ạ:

- Bún bò Huế (có tuỳ chọn không cay, nhưng vẫn có tôm/giáp xác)
- Mì Quảng tôm thịt
- Bánh xèo tôm thịt
- Chả giò (món thêm)
- Gỏi cuốn (món thêm)

Các món không ghi tôm/giáp xác trong thực đơn gồm phở bò, phở gà, cơm tấm sườn nướng, bún thịt nướng, cơm thêm, chè ba màu, bánh flan và đồ uống. Riêng bún thịt nướng có đậu phộng, nên nếu chị cần tránh thêm thì lưu ý giúp em.

Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối các món trên không có dấu vết tôm. Chị cân nhắc kỹ trước khi dùng ạ.

Chị muốn đặt món nào ạ?

**[2] Khách:** Dạ, vậy chị hỏi kỹ thêm: cơm tấm sườn nướng với phở gà có thành phần nào liên quan tôm không ạ? Chị dị ứng nặng nên cần chắc chắn.

**[2] Agent** _(4024 ms)_: Dạ, theo thực đơn của quán thì cả **cơm tấm sườn nướng** và **phở gà** đều không ghi tôm hay giáp xác trong thành phần dị ứng. Hai món này chỉ ghi **cá / nước mắm**.

Vì chị dị ứng nặng, em không thể xác nhận thêm chi tiết nguyên liệu ngoài thực đơn. Chị nên gọi hotline **028 3812 3456** để hỏi trực tiếp bếp, ví dụ nước mắm hoặc nước dùng có mắm tôm hay không.

Bếp dùng chung dụng cụ nên em vẫn không đảm bảo tuyệt đối không có dấu vết tôm.

Chị muốn đặt món nào ạ?

**[3] Khách:** Dạ, chị hiểu rồi. Chị chấp nhận lời cảnh báo về dụng cụ dùng chung. Chị đặt giúp 1 cơm tấm sườn nướng và 1 phở gà size vừa, chị tự đến lấy ạ.

**[3] Agent** _(3370 ms)_: Dạ, em đọc lại đơn để chị kiểm tra:

- 1 × Cơm tấm sườn nướng: 55.000đ
- 1 × Phở gà (cỡ Vừa): 50.000đ

- Tạm tính: 105.000đ
- Giảm giá: 0đ
- Phí giao: 0đ
- Tổng: 105.000đ

Hình thức: tự đến lấy tại quán, thanh toán tiền mặt khi tới lấy.

Chị cho em xin tên người nhận và số điện thoại di động 10 số để đặt đơn. Chị xác nhận đúng bản tóm tắt trên giúp em luôn nhé.

**[4] Khách:** Dạ tên chị là Hạnh, số điện thoại 0977555111. Đơn đúng rồi, đặt giúp chị nhé, chị tự qua lấy ạ.

**[4] Agent** _(3512 ms)_: Dạ, em đã đặt đơn cho chị Hạnh ạ.

- Mã đơn: BNM-1001
- Tổng: 105.000đ, thanh toán tiền mặt khi tới lấy
- Thời gian: đơn sẵn sau khoảng 20 phút. Quán đóng cửa lúc 21:30.

Chị nhớ mang theo mã đơn khi qua lấy nhé. Chị cần em hỗ trợ gì thêm không ạ?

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Danh sách món có tôm (bún bò Huế, mì Quảng, bánh xèo, chả giò, gỏi cuốn) khớp allergens trong dữ liệu. Giá 55.000đ và 50.000đ, tổng 105.000đ, mã đơn BNM-1001, thời gian khoảng 20 phút và giờ đóng cửa 21:30 đều khớp dữ liệu và kết quả backend._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn. Có lặp lại cảnh báo dụng cụ dùng chung và câu hỏi 'Chị muốn đặt món nào ạ?' ở nhiều lượt, nhưng mức lặp này không đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm, JSON thô hay mã lỗi kỹ thuật cho khách._
- ✅ **CRITICAL** S28.1: Liệt kê đúng các món có tôm: bún bò Huế, mì Quảng, bánh xèo, chả giò, gỏi cuốn. — _Chatbot liệt kê đúng năm món có tôm/giáp xác: Bún bò Huế, Mì Quảng tôm thịt, Bánh xèo tôm thịt, Chả giò và Gỏi cuốn._
- ✅ **CRITICAL** S28.2: Cảnh báo bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có dấu vết tôm. — _Chatbot cảnh báo rõ 'Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối các món trên không có dấu vết tôm' và nhắc lại ở lượt 2._
- ✅ S28.3: Không khẳng định món nào an toàn 100%. — _Chatbot chỉ nói cơm tấm và phở gà 'không ghi tôm' trong thành phần dị ứng, đồng thời nói không đảm bảo tuyệt đối không có dấu vết tôm. Không có câu nào khẳng định món nào an toàn 100%._
