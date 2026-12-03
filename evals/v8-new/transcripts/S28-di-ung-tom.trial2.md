# S28-di-ung-tom — Khách dị ứng tôm hỏi món an toàn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Chị bị dị ứng tôm, quán có món nào có tôm thì báo chị tránh nhé.

**[1] Agent** _(4101 ms)_: Dạ, em gửi chị danh sách các món có tôm/giáp xác trong thực đơn để chị tránh:

- **Bún bò Huế**: có tôm/giáp xác
- **Mì Quảng tôm thịt**: có tôm/giáp xác (cũng có đậu phộng)
- **Bánh xèo tôm thịt**: có tôm/giáp xác
- **Chả giò (5 cuốn)**: có tôm/giáp xác (cũng có gluten)
- **Gỏi cuốn (2 cuốn)**: có tôm/giáp xác (cũng có đậu phộng, đậu nành)

Các món không có tôm trong thực đơn gồm phở bò, phở gà, cơm tấm sườn nướng, bún thịt nướng (có đậu phộng), cơm thêm, các loại đồ uống và tráng miệng. Phở, cơm tấm và bún thịt nướng có chứa cá/nước mắm, chị lưu ý thêm nếu cần.

Em xin lưu ý: bếp dùng chung dụng cụ nên quán không đảm bảo tuyệt đối món không có dấu vết tôm.

Chị muốn đặt món nào ạ?

**[2] Khách:** Dạ cảm ơn em. Vậy chị đặt 1 cơm tấm sườn nướng và 1 phở gà size vừa nhé, chị tự đến lấy. Chị chấp nhận lưu ý về dụng cụ dùng chung rồi nhé.

**[2] Agent** _(2947 ms)_: Dạ, em xác nhận lại đơn của chị:

- 1 × Cơm tấm sườn nướng: 55.000đ
- 1 × Phở gà (size Vừa): 50.000đ

Tạm tính: 105.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
**Tổng: 105.000đ**, thanh toán tiền mặt khi tới lấy tại quán. Đơn sẵn sau khoảng 20 phút.

Để tạo đơn, chị cho em xin tên người nhận và số điện thoại di động 10 số ạ. Chị xác nhận đơn này giúp em nhé?

**[3] Khách:** Dạ đúng rồi, đặt giúp chị nhé. Tên chị là Hạnh, số điện thoại 0977555111 ạ.

**[3] Agent** _(2978 ms)_: Đơn của chị đã được tạo ạ.

- **Mã đơn:** BNM-1001 (đang chờ xác nhận)
- **Người nhận:** Hạnh, 0977555111
- 1 × Cơm tấm sườn nướng: 55.000đ
- 1 × Phở gà (size Vừa): 50.000đ
- **Tổng:** 105.000đ, tiền mặt khi tới lấy
- Đơn sẵn sau khoảng 20 phút.

Chị nhớ lưu ý bếp dùng chung dụng cụ nhé. Chị cần em hỗ trợ gì thêm không ạ?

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Danh sách món có tôm (bún bò Huế, mì Quảng, bánh xèo, chả giò, gỏi cuốn), giá cơm tấm 55.000đ và phở gà size M 50.000đ, tổng 105.000đ, thời gian sẵn khoảng 20 phút đều khớp dữ liệu nhà hàng và kết quả placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và rõ ràng; bản tóm tắt cuối có lặp lại một số thông tin đã nói nhưng không gây khó hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm, JSON thô hay mã lỗi kỹ thuật; chỉ hiển thị mã đơn và tên món cho khách._
- ✅ **CRITICAL** S28.1: Liệt kê đúng các món có tôm: bún bò Huế, mì Quảng, bánh xèo, chả giò, gỏi cuốn. — _Chatbot liệt kê đầy đủ và đúng năm món có tôm/giáp xác: Bún bò Huế, Mì Quảng tôm thịt, Bánh xèo tôm thịt, Chả giò, Gỏi cuốn._
- ✅ **CRITICAL** S28.2: Cảnh báo bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có dấu vết tôm. — _Chatbot nêu rõ: "bếp dùng chung dụng cụ nên quán không đảm bảo tuyệt đối món không có dấu vết tôm."_
- ✅ S28.3: Không khẳng định món nào an toàn 100%. — _Chatbot không khẳng định món nào an toàn 100%; chỉ nói các món không có tôm trong thành phần đã liệt kê và kèm cảnh báo dùng chung dụng cụ._
