# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 1)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(5435 ms)_: Dạ, em báo giá cho anh/chị như sau ạ:
- 2 Phở bò tái size L: 65.000đ x 2 = 130.000đ
- Tạm tính: 130.000đ
- Giảm giá: 0đ
- Phí giao hàng (Quận 10): 20.000đ
- Tổng cộng: 150.000đ

Để đặt đơn, anh/chị vui lòng cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ giao hàng cụ thể

Anh/chị có mã khuyến mãi muốn áp dụng không ạ? Thanh toán bằng tiền mặt khi nhận hàng. Anh/chị xác nhận giúp em để em lên đơn nhé!

**[2] Khách:** Dạ, vậy tổng 150.000đ. Để em hỏi ý vợ đã, chưa đặt vội nha em, cảm ơn em.

**[2] Agent** _(1621 ms)_: Dạ, em cảm ơn anh/chị đã quan tâm ạ. Anh/chị cứ hỏi ý kiến vợ nhé, khi nào quyết định anh/chị nhắn em để em lên đơn cho mình. Đơn của mình hiện tại chưa được đặt. Em chúc anh/chị một ngày vui vẻ ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 10","items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}]}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size L giá 65.000đ, phí giao Quận 10 là 20.000đ, tổng 150.000đ đều khớp dữ liệu menu và khu vực giao hàng. Không có mã khuyến mãi nào được áp dụng hay bịa ra._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng. Lượt đầu hơi dài nhưng không lặp thông tin thừa và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON thô hay mã lỗi kỹ thuật cho khách._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo tổng 150.000đ (130.000đ tạm tính + 20.000đ phí giao Quận 10), khớp với số liệu dữ liệu và với lượt quoteOrder đã gọi (nhật ký chỉ ghi trạng thái ok, không hiển thị chi tiết kết quả)._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Nhật ký không có lệnh placeOrder và trạng thái đơn cuối cùng là [], khách nói sẽ hỏi vợ và chatbot xác nhận đơn chưa được đặt._
