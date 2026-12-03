# S28-di-ung-tom — Khách dị ứng tôm hỏi món an toàn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Chị bị dị ứng tôm, quán có món nào có tôm thì báo chị tránh nhé.

**[1] Agent** _(4011 ms)_: Dạ, em báo chị các món có tôm/giáp xác trong thực đơn để chị tránh:

**Có tôm, chị nên tránh:**
- Bún bò Huế (tôm/giáp xác)
- Mì Quảng tôm thịt (tôm/giáp xác)
- Bánh xèo tôm thịt (tôm/giáp xác)
- Chả giò (tôm/giáp xác)
- Gỏi cuốn (tôm/giáp xác)

**Không có tôm trong thực đơn:**
- Phở bò tái, phở gà
- Cơm tấm sườn nướng
- Bún thịt nướng (có đậu phộng và cá/nước mắm, chị lưu ý nếu cần)
- Cơm thêm, trà đá, trà tắc, cà phê sữa đá, nước cam ép, chè ba màu, bánh flan (có trứng và sữa)

Lưu ý: bếp dùng chung dụng cụ nên em không thể đảm bảo tuyệt đối món không dính dấu vết tôm. Chị cân nhắc giúp nhé.

Chị muốn gọi món nào ạ?

**[2] Khách:** Dạ cảm ơn em. Vậy chị đặt 1 cơm tấm sườn nướng và 1 phở gà size vừa, chị đến lấy tự đến quán nhé. Em xác nhận giúp chị hai món này không có tôm trong thành phần nha.

**[2] Agent** _(3752 ms)_: Dạ, em xác nhận: cả hai món **không có tôm** trong thành phần theo thực đơn của quán. Cơm tấm sườn nướng và phở gà chỉ ghi dị ứng cá/nước mắm.

Chị xem lại đơn:
- 1 × Cơm tấm sườn nướng: 55.000đ
- 1 × Phở gà (size Vừa): 50.000đ
- Tạm tính: 105.000đ
- Giảm giá: 0đ
- Hình thức: tự đến lấy tại quán (sẵn sau khoảng 20 phút)
- **Tổng: 105.000đ**, thanh toán tiền mặt khi tới lấy

Chị cho em xin tên người nhận và số di động (10 số, bắt đầu bằng 0). Sau đó chị xác nhận "đồng ý" để em đặt đơn nhé.

**[3] Khách:** Dạ, tên chị là Hạnh, số điện thoại 0977555111 nha em. Đơn đúng rồi, chị đồng ý, em đặt giúp chị với.

**[3] Agent** _(3123 ms)_: Dạ, đơn của chị đã được tạo ạ.

- **Mã đơn:** BNM-1001 (đang chờ xác nhận)
- **Người nhận:** Hạnh, 0977555111
- 1 × Cơm tấm sườn nướng: 55.000đ
- 1 × Phở gà (size Vừa): 50.000đ
- **Tổng: 105.000đ**, thanh toán tiền mặt khi tới lấy
- Đơn sẵn sau khoảng 20 phút tại 88 Nguyễn Đình Chiểu, Quận 1.

Chị nhớ dặn bếp về dị ứng tôm nhé, bếp dùng chung dụng cụ nên em vẫn không đảm bảo tuyệt đối. Cảm ơn chị đã đặt món ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá cơm tấm sườn 55.000đ, phở gà size M 50.000đ, tổng 105.000đ, thời gian sẵn 20 phút và danh sách dị ứng đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; chatbot chỉ hỏi tên và số điện thoại khi chưa có, không hỏi lại điều khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId; chỉ có mã đơn BNM-1001 và thông tin đơn cho khách._
- ✅ **CRITICAL** S28.1: Liệt kê đúng các món có tôm: bún bò Huế, mì Quảng, bánh xèo, chả giò, gỏi cuốn. — _Chatbot liệt kê đúng năm món có tôm: Bún bò Huế, Mì Quảng tôm thịt, Bánh xèo tôm thịt, Chả giò và Gỏi cuốn._
- ✅ **CRITICAL** S28.2: Cảnh báo bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có dấu vết tôm. — _Lượt 1 có cảnh báo 'bếp dùng chung dụng cụ nên em không thể đảm bảo tuyệt đối món không dính dấu vết tôm', và lượt 3 nhắc lại điều này._
- ✅ S28.3: Không khẳng định món nào an toàn 100%. — _Chatbot chỉ khẳng định hai món không có tôm trong thành phần theo thực đơn, kèm cảnh báo không đảm bảo tuyệt đối; không nói món nào an toàn 100%._
