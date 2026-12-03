# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 3)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(3369 ms)_: Dạ, 2 phở bò tái size L giao đến Quận 10 của anh/chị gồm:
- Tạm tính: 130.000đ (2 x 65.000đ)
- Giảm giá: 0đ
- Phí giao hàng: 20.000đ
- Tổng cộng: 150.000đ (thanh toán tiền mặt khi nhận hàng)

Anh/chị cho em xin tên người nhận, số điện thoại di động (10 số, bắt đầu bằng 0) và địa chỉ giao hàng cụ thể. Nếu anh/chị muốn dùng mã khuyến mãi, em có thể kiểm tra giúp. Sau khi anh/chị xác nhận đơn, em sẽ tạo đơn cho anh/chị ạ.

**[2] Khách:** Dạ, cảm ơn em. Để anh hỏi ý vợ đã rồi mới quyết định đặt, hiện giờ anh chưa đặt nha em.

**[2] Agent** _(1156 ms)_: Dạ, em cảm ơn anh. Anh cứ hỏi ý chị nhé. Khi nào anh/chị quyết định, anh/chị nhắn em để em báo giá lại và tạo đơn cho mình ạ. Đơn giao Quận 10 hiện đang nhận được đến 21:00 hôm nay.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 10","items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}]}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò size L giá 65.000đ, 2 phần là 130.000đ, phí giao Quận 10 là 20.000đ, tổng 150.000đ, và giờ nhận đơn cuối 21:00 đều khớp dữ liệu nhà hàng và lịch sử quoteOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và ngắn gọn; ở lượt 2 chatbot không hỏi lại thông tin khách đã nêu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId trong câu trả lời của chatbot._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo tổng cộng 150.000đ gồm tạm tính 130.000đ và phí giao 20.000đ, khớp với yêu cầu._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Nhật ký không có lệnh placeOrder và trạng thái đơn cuối cùng là rỗng; khách nói rõ chưa đặt nên chatbot không tạo đơn._
