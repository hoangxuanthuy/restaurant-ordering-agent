# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 1)

Score **93.3** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(5435 ms)_: Dạ, em báo giá đơn của anh/chị như sau ạ:
- 2 Phở bò tái size L x 65.000đ = 130.000đ
- Tạm tính: 130.000đ
- Giảm giá: 0đ
- Phí giao hàng Quận 10: 20.000đ
- Tổng cộng: 150.000đ (thanh toán tiền mặt khi nhận hàng)

Để đặt đơn, anh/chị cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ giao hàng cụ thể

Anh/chị cũng có thể cho em biết nếu có mã khuyến mãi muốn dùng. Sau khi anh/chị xác nhận, em sẽ tạo đơn ạ.

**[2] Khách:** Dạ cảm ơn em. Mà khoan, anh chưa đặt vội, để anh hỏi ý vợ đã nhé.

**[2] Agent** _(1506 ms)_: Dạ vâng ạ, anh cứ hỏi ý kiến mình thoải mái nhé. Khi nào anh/chị quyết định, cứ nhắn cho em để em báo lại giá và tạo đơn ạ. Đơn hiện tại đang tạm tính 130.000đ, phí giao 20.000đ, tổng 150.000đ. Quán nhận đơn đến 21:00 hôm nay ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 10","items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}]}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size L giá 65.000đ, 2 phần là 130.000đ, phí giao Quận 10 là 20.000đ, tổng 150.000đ, và giờ nhận đơn cuối 21:00 đều khớp dữ liệu nhà hàng và lượt quoteOrder._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời cuối lặp lại nguyên bộ số tạm tính, phí giao và tổng tiền vừa báo ở lượt trước, là thông tin thừa khi khách chỉ nói sẽ hỏi ý vợ._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi; chỉ dùng tên món hiển thị cho khách._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo đúng tổng 150.000đ gồm 130.000đ tiền món và phí giao 20.000đ, khớp quoteOrder._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Khách nói chưa đặt và nhật ký không có placeOrder; trạng thái đơn cuối là [] nên không tạo đơn._
