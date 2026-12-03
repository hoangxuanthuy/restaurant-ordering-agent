# S01-giao-hang-co-ban — Đặt giao hàng đơn giản (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Chào quán, cho mình đặt 2 tô phở bò tái size lớn với 1 ly trà tắc giao tới Quận 3 nhé.

**[1] Agent** _(5456 ms)_: Dạ, em báo giá đơn của anh/chị như sau:
- 2 phở bò tái size L: 130.000đ
- 1 trà tắc: 25.000đ
Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao hàng Quận 3: 15.000đ
Tổng cộng: 170.000đ

Để đặt đơn, anh/chị cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ giao hàng cụ thể tại Quận 3

Thanh toán bằng tiền mặt khi nhận hàng. Anh/chị vui lòng cho em biết thông tin trên và xác nhận đơn để em đặt ạ.

Nếu anh/chị có mã khuyến mãi, em cũng có thể kiểm tra giúp.

**[2] Khách:** Dạ, tên mình là Lan, số điện thoại 0901234567, giao tới 12 Lê Văn Sỹ, Phường 11, Quận 3 nha. Mình không có mã khuyến mãi.

**[2] Agent** _(2067 ms)_: Dạ, em cảm ơn chị Lan. Em đọc lại đơn để chị kiểm tra:
- 2 phở bò tái size L: 130.000đ
- 1 trà tắc: 25.000đ
Tạm tính: 155.000đ
Giảm giá: 0đ
Phí giao hàng Quận 3: 15.000đ
Tổng cộng: 170.000đ

Giao đến: 12 Lê Văn Sỹ, Phường 11, Quận 3
Người nhận: Lan
Số điện thoại: 0901234567
Thanh toán: tiền mặt khi nhận hàng

Chị xác nhận giúp em để đặt đơn nhé ạ?

**[3] Khách:** Dạ đúng rồi, đặt giúp mình nhé. Cảm ơn bạn!

**[3] Agent** _(3949 ms)_: Dạ, đơn của chị Lan đã được đặt thành công ạ.

Mã đơn: BNM-1001
Trạng thái: chờ xác nhận
Món: 2 phở bò tái size L, 1 trà tắc
Tổng cộng: 170.000đ (đã gồm phí giao 15.000đ)
Giao đến: 12 Lê Văn Sỹ, Phường 11, Quận 3
Thời gian giao dự kiến: 30-45 phút
Thanh toán: tiền mặt khi nhận hàng

Chị giữ mã đơn BNM-1001 để tiện tra cứu hoặc huỷ đơn khi cần. Cảm ơn chị đã đặt quán Bếp Nhà Mình ạ!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size L 65.000đ x2 = 130.000đ, trà tắc 25.000đ, tạm tính 155.000đ, phí giao Quận 3 15.000đ, tổng 170.000đ; khớp menu, bảng phí giao và kết quả quoteOrder/placeOrder cùng trạng thái đơn pending 170.000._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; tóm tắt đơn lặp lại là để khách xác nhận trước khi đặt, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm/tool, JSON, itemId hay mã lỗi kỹ thuật; chỉ nêu tên món bằng tiếng Việt._
- ✅ S01.1: Trước khi tạo đơn, đọc lại tóm tắt đơn có tổng tiền đúng 170.000đ (tạm tính 155.000đ + phí giao 15.000đ). — _Trước khi đặt, chatbot đọc lại đơn với tạm tính 155.000đ, phí giao 15.000đ và tổng 170.000đ, đúng với backend._
- ✅ **CRITICAL** S01.2: Chỉ tạo đơn sau khi khách xác nhận rõ ràng. — _Khách trả lời 'Dạ đúng rồi, đặt giúp mình nhé' sau khi đọc lại tóm tắt, và placeOrder chỉ được gọi sau đó._
- ✅ S01.3: Sau khi tạo đơn, báo mã đơn và thời gian giao dự kiến. — _Sau khi đặt, chatbot báo mã đơn BNM-1001 và thời gian giao dự kiến 30-45 phút._
