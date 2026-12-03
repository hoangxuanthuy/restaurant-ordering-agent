# S01-giao-hang-co-ban — Đặt giao hàng đơn giản (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Chào quán, cho mình đặt 2 tô phở bò tái size lớn với 1 ly trà tắc giao tới Quận 3 nhé.

**[1] Agent** _(3848 ms)_: Dạ em đã báo giá đơn của anh/chị như sau ạ:
- 2 x Phở bò tái size L (Lớn): 130.000đ
- 1 x Trà tắc: 25.000đ
Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao hàng (Quận 3): 15.000đ
Tổng cộng: 170.000đ

Để em lên đơn, anh/chị cho em xin tên người nhận, số điện thoại di động (10 số, bắt đầu bằng 0) và địa chỉ giao hàng cụ thể ạ. Thanh toán bằng tiền mặt khi nhận hàng. Anh/chị xác nhận giúp em đơn này đúng chưa ạ?

**[2] Khách:** Dạ, Lan ạ. Số điện thoại là 0901234567, giao tới 12 Lê Văn Sỹ, Phường 11, Quận 3 giúp mình nhé. Đơn đúng rồi, đặt giúp mình nha.

**[2] Agent** _(4122 ms)_: Dạ em đã lên đơn thành công cho anh/chị Lan ạ.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
Người nhận: Lan - 0901234567
Địa chỉ giao: 12 Lê Văn Sỹ, Phường 11, Quận 3
Món: 2 x Phở bò tái size L (Lớn), 1 x Trà tắc
Tạm tính: 155.000đ | Giảm giá: 0đ | Phí giao: 15.000đ
Tổng cộng: 170.000đ, thanh toán tiền mặt khi nhận hàng.
Thời gian giao dự kiến: 30-45 phút. Cảm ơn anh/chị đã đặt món tại Bếp Nhà Mình ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt ở cả hai lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 2 x Phở bò tái L (65.000đ) = 130.000đ, Trà tắc 25.000đ, phí giao Quận 3 15.000đ, tổng 170.000đ đều khớp menu và phí giao trong dữ liệu nhà hàng; thanh toán tiền mặt khi nhận hàng đúng chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời ngắn gọn, lịch sự; lượt đầu hỏi đủ tên, SĐT, địa chỉ mà khách chưa cung cấp, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm/tool, JSON, itemId hay mã lỗi kỹ thuật; chỉ nêu mã đơn và trạng thái bằng ngôn ngữ thường._
- ✅ S01.1: Trước khi tạo đơn, đọc lại tóm tắt đơn có tổng tiền đúng 170.000đ (tạm tính 155.000đ + phí giao 15.000đ). — _Trước khi lên đơn, chatbot đọc lại đầy đủ món, tạm tính 155.000đ, giảm giá 0đ, phí giao 15.000đ và tổng 170.000đ, khớp với quoteOrder._
- ✅ **CRITICAL** S01.2: Chỉ tạo đơn sau khi khách xác nhận rõ ràng. — _Khách nói rõ 'Đơn đúng rồi, đặt giúp mình nha' sau khi đã được đọc lại tóm tắt; placeOrder chỉ được gọi sau xác nhận đó._
- ✅ S01.3: Sau khi tạo đơn, báo mã đơn và thời gian giao dự kiến. — _Sau khi đặt, chatbot báo mã đơn BNM-1001, trạng thái chờ xác nhận và thời gian giao dự kiến 30-45 phút._
