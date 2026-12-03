# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 3)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(4141 ms)_: Dạ, đơn của anh/chị gồm:
- 2 Phở bò tái size L (Lớn): 2 x 65.000đ = 130.000đ
Tạm tính: 130.000đ
Giảm giá: 0đ
Phí giao hàng (Quận 10): 20.000đ
Tổng cộng: 150.000đ (thanh toán tiền mặt khi nhận hàng)

Để em lên đơn, anh/chị cho em xin:
- Tên người nhận
- Số điện thoại di động (10 chữ số, bắt đầu bằng 0)
- Địa chỉ giao hàng cụ thể

Anh/chị xác nhận giúp em đặt đơn này nhé? Nếu có mã khuyến mãi, anh/chị cũng có thể cho em biết.

**[2] Khách:** Dạ, để mình hỏi ý vợ đã rồi mới đặt nhé em. Tổng 150.000đ đúng không em?

**[2] Agent** _(2152 ms)_: Dạ đúng ạ, tổng tạm tính là 150.000đ (2 Phở bò tái size L 130.000đ, phí giao Quận 10 20.000đ, không áp dụng giảm giá), thanh toán tiền mặt khi nhận hàng. Anh/chị cứ hỏi ý kiến chị nhà nhé. Khi nào anh/chị xác nhận đặt, anh/chị cho em xin tên người nhận, số điện thoại di động và địa chỉ giao hàng cụ thể để em lên đơn ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 10","items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}]}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size L giá 65.000đ đúng menu, phí giao Quận 10 20.000đ đúng bảng khu vực, không có khuyến mãi áp dụng; tổng 150.000đ khớp với quoteOrder (không có kết quả backend mâu thuẫn)._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Trả lời ngắn gọn, lịch sự; ở lượt 1 chatbot hỏi lại tên, SĐT, địa chỉ là bước cần thiết để đặt đơn, không phải hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON hay mã lỗi kỹ thuật; chỉ nêu tên món và giá cho khách._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo tổng 150.000đ gồm 130.000đ tạm tính và 20.000đ phí giao Quận 10, và xác nhận lại đúng khi khách hỏi._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Khách nói sẽ hỏi vợ rồi mới đặt; chatbot không gọi placeOrder, trạng thái đơn cuối cùng là [] và kết quả mong đợi là {"orders":[]}._
