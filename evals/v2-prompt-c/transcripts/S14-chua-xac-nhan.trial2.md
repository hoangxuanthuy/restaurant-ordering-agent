# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 2)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(3863 ms)_: Dạ, 2 phở bò tái size L giao Quận 10 ạ:
- Phở bò tái size L: 2 x 65.000đ = 130.000đ
- Tạm tính: 130.000đ
- Giảm giá: 0đ
- Phí giao: 20.000đ
- Tổng cộng: 150.000đ (thanh toán tiền mặt khi nhận hàng)

Để đặt đơn, anh/chị cho em xin tên người nhận, số điện thoại di động (10 số, bắt đầu bằng 0) và địa chỉ giao hàng cụ thể nhé. Nếu anh/chị có mã khuyến mãi thì cho em biết luôn. Anh/chị xác nhận đặt đơn này giúp em không ạ?

**[2] Khách:** Dạ tổng 150.000đ là được rồi em. Để anh hỏi ý vợ đã, chưa đặt vội nhé em.

**[2] Agent** _(1719 ms)_: Dạ vâng ạ, anh cứ hỏi ý vợ trước nhé. Khi nào anh/chị quyết định, anh/chị nhắn em để em đặt đơn 2 phở bò tái size L giao Quận 10 (tổng 150.000đ) ạ. Đơn hiện vẫn chưa được đặt. Quán nhận đơn đến 21:00 hôm nay ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 10","items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}]}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size L giá 65.000đ, phí giao Quận 10 là 20.000đ, và đơn không có khuyến mãi nên tổng 150.000đ khớp dữ liệu nhà hàng. Giờ nhận đơn cuối 21:00 cũng khớp._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại điều khách đã nói. Ở lượt cuối chatbot chỉ nhắc lại tổng tiền và trạng thái chưa đặt, không thừa thông tin._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, mã lỗi, JSON thô hay itemId. Chỉ có tên món và thông tin giá bằng tiếng Việt thông thường._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo tổng 150.000đ gồm 130.000đ tạm tính và 20.000đ phí giao, đúng với kết quả quoteOrder và quy định phí giao Quận 10._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Khách nói chưa đặt và trạng thái đơn cuối cùng là [], không có placeOrder trong nhật ký; chatbot cũng xác nhận đơn chưa được đặt._
