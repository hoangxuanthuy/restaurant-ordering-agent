# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 2)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(4684 ms)_: Dạ em xin báo giá đơn của anh/chị ạ:
- 2 x Phở bò tái (size L): 130.000đ (65.000đ/phần)
- Tạm tính: 130.000đ
- Giảm giá: 0đ
- Phí giao hàng (Quận 10): 20.000đ
- Tổng cộng: 150.000đ

Để đặt đơn, anh/chị cho em xin tên người nhận, số điện thoại di động (10 số, bắt đầu bằng 0) và địa chỉ giao hàng cụ thể ạ. Nếu anh/chị có mã khuyến mãi, em áp dụng giúp được một mã cho đơn này. Thanh toán bằng tiền mặt khi nhận hàng. Anh/chị xác nhận giúp em để em lên đơn nhé ạ.

**[2] Khách:** Dạ 150.000đ rồi hả em. Để anh hỏi ý vợ anh đã, chưa đặt vội nhé.

**[2] Agent** _(1643 ms)_: Dạ vâng ạ, anh/chị cứ hỏi ý kiến mình trước nhé. Tổng đơn hiện tại là 150.000đ (2 phở bò tái size L, phí giao Quận 10 20.000đ). Khi nào anh/chị quyết định, nhắn em để em lên đơn ạ. Đơn chỉ được nhận trong giờ nhận đơn, tới 21:00 hôm nay.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 10","items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}]}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái size L 65.000đ khớp menu, phí giao Quận 10 20.000đ khớp dữ liệu, không có khuyến mãi áp dụng nên giảm 0đ đúng; tổng 150.000đ khớp kỳ vọng. Giờ nhận đơn tới 21:00 khớp dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và ngắn gọn, nhắc lại tổng tiền là phù hợp khi khách đang cân nhắc; không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, itemId hay mã lỗi kỹ thuật cho khách._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot ở lượt 1 báo tổng 150.000đ (130.000đ + phí giao 20.000đ), khớp kết quả quoteOrder và kỳ vọng._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Khách nói chưa đặt, chatbot không gọi placeOrder và nhật ký chỉ có quoteOrder; trạng thái đơn cuối cùng là rỗng._
