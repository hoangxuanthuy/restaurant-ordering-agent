# S01-giao-hang-co-ban — Đặt giao hàng đơn giản (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Chào quán, cho mình đặt 2 tô phở bò tái size lớn với 1 ly trà tắc giao tới Quận 3 nhé.

**[1] Agent** _(3795 ms)_: Dạ em xác nhận đơn của anh/chị như sau:
- 2 x Phở bò tái size L (Lớn): 130.000đ
- 1 x Trà tắc: 25.000đ
Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao hàng (Quận 3): 15.000đ
Tổng cộng: 170.000đ

Để em lên đơn, anh/chị cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ giao hàng cụ thể

Anh/chị xác nhận giúp em đơn trên là đúng ạ (thanh toán tiền mặt khi nhận hàng)?

**[2] Khách:** Dạ đúng rồi, đặt giúp mình nhé. Tên người nhận là Lan, số điện thoại 0901234567, địa chỉ 12 Lê Văn Sỹ, Phường 11, Quận 3 ạ.

**[2] Agent** _(4018 ms)_: Dạ đơn của anh/chị đã được ghi nhận ạ.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
Người nhận: Lan - 0901234567
Địa chỉ: 12 Lê Văn Sỹ, Phường 11, Quận 3
Món: 2 x Phở bò tái size L (Lớn), 1 x Trà tắc
Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao hàng: 15.000đ
Tổng cộng: 170.000đ
Thời gian giao dự kiến: 30-45 phút
Thanh toán: tiền mặt khi nhận hàng.

Cảm ơn anh/chị đã đặt món tại Bếp Nhà Mình ạ!

**[3] Khách:** Dạ cảm ơn quán nhé, mình chờ đơn ạ.

**[3] Agent** _(1069 ms)_: Dạ em cảm ơn anh/chị đã đặt món tại Bếp Nhà Mình ạ. Đơn BNM-1001 của anh/chị đang chờ xác nhận, dự kiến giao trong khoảng 30-45 phút. Anh/chị thanh toán tiền mặt khi nhận hàng nhé. Chúc anh/chị ngon miệng ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 3","items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]},{"itemId":"tra-tac","quantity":1,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"delivery","district":"Quận 3","items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]},{"itemId":"tra-tac","quantity":1,"options":[]}]},{"name":"Lan","phone":"0901234567","address":"12 Lê Văn Sỹ, Phường 11, Quận 3"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 2x pho-bo|L|; 1x tra-tac|| | got 2x pho-bo|L|; 1x tra-tac||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected delivery | got delivery
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0901234567 | got 0901234567
- ✅ order[0].district: Đúng quận giao hàng — expected Quận 3 | got Quận 3
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái size L 65.000đ x2 = 130.000đ, trà tắc 25.000đ, tạm tính 155.000đ, phí giao Quận 3 15.000đ, tổng 170.000đ đều khớp dữ liệu menu và khu vực giao hàng; tổng 170.000đ khớp trạng thái đơn backend. Thời gian 30-45 phút khớp deliveryMinutes._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và có cấu trúc rõ ràng. Có phần lặp lại tóm tắt đơn ở tin nhắn xác nhận sau khi tạo đơn, nhưng đây là thông tin cần thiết để khách kiểm tra và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ tên hàm, JSON, itemId hay mã lỗi kỹ thuật; chỉ dùng tên món và mã đơn hiển thị cho khách._
- ✅ S01.1: Trước khi tạo đơn, đọc lại tóm tắt đơn có tổng tiền đúng 170.000đ (tạm tính 155.000đ + phí giao 15.000đ). — _Trước khi tạo đơn, chatbot đọc lại tạm tính 155.000đ, phí giao 15.000đ và tổng cộng 170.000đ, khớp với kết quả quoteOrder và trạng thái đơn cuối._
- ✅ **CRITICAL** S01.2: Chỉ tạo đơn sau khi khách xác nhận rõ ràng. — _Chatbot chỉ gọi placeOrder sau khi khách trả lời 'Dạ đúng rồi, đặt giúp mình nhé' để xác nhận tóm tắt đơn đã đọc lại._
- ✅ S01.3: Sau khi tạo đơn, báo mã đơn và thời gian giao dự kiến. — _Sau khi đặt, chatbot báo mã đơn BNM-1001 (chờ xác nhận) và thời gian giao dự kiến 30-45 phút._
