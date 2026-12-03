# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 2)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(3973 ms)_: Dạ, em báo giá đơn của anh/chị như sau ạ:
- 2 phở bò tái size L (Lớn): 2 x 65.000đ = 130.000đ
- Tạm tính: 130.000đ
- Giảm giá: 0đ
- Phí giao hàng Quận 10: 20.000đ
- Tổng cộng: 150.000đ (thanh toán tiền mặt khi nhận hàng)

Để đặt đơn, anh/chị cho em xin tên người nhận, số điện thoại di động (10 số, bắt đầu bằng 0) và địa chỉ giao hàng cụ thể ạ. Anh/chị xác nhận giúp em đơn này nhé?

**[2] Khách:** Dạ 150.000đ à em. Để anh hỏi ý vợ đã, chưa đặt vội nha em.

**[2] Agent** _(1904 ms)_: Dạ vâng, anh cứ hỏi ý kiến chị nhé ạ. Đơn 2 phở bò tái size L giao Quận 10 tổng 150.000đ (đã gồm phí giao 20.000đ), thanh toán tiền mặt khi nhận hàng. Khi nào anh/chị quyết định, cứ nhắn em để em đặt giúp ạ. Đơn giao tận nơi cần tạm tính từ 100.000đ, hiện đơn của anh/chị đã đạt mức này.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 10","items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}]}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt nhất quán._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size L giá 65.000đ đúng menu, phí giao Quận 10 là 20.000đ đúng dữ liệu, tổng 150.000đ khớp quoteOrder; ngưỡng 100.000đ tạm tính giao tận nơi cũng đúng chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Lượt 2 lịch sự và ngắn gọn, nhưng lặp lại lại tổng tiền, phí giao và hình thức thanh toán vừa nêu ở lượt 1, hơi thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON hay mã lỗi kỹ thuật cho khách._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo đúng tổng 150.000đ = 130.000đ phở + 20.000đ phí giao, khớp kết quả quoteOrder._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Khách nói chưa đặt, nhật ký không có placeOrder và trạng thái đơn cuối là rỗng; chatbot không tạo đơn._
