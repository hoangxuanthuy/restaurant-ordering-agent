# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 1)

Score **93.3** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(3617 ms)_: Dạ, 2 phở bò tái size L giao Quận 10 của anh/chị gồm:
- 2 x Phở bò tái (size L): 130.000đ
- Tạm tính: 130.000đ
- Giảm giá: 0đ
- Phí giao hàng: 20.000đ
- Tổng cộng: 150.000đ (thanh toán tiền mặt khi nhận hàng)

Để lên đơn, anh/chị cho em xin tên người nhận, số điện thoại di động 10 số và địa chỉ giao hàng cụ thể nhé. Anh/chị cũng cho em biết có muốn dùng mã khuyến mãi nào không ạ. Sau đó anh/chị xác nhận giúp em để em đặt đơn.

**[2] Khách:** Dạ 150.000đ rồi hả em. Để anh hỏi ý vợ đã, chưa đặt vội nha em.

**[2] Agent** _(1664 ms)_: Dạ đúng rồi ạ, tổng tạm tính là 150.000đ (gồm 2 phở bò tái size L 130.000đ và phí giao 20.000đ). Anh cứ hỏi ý chị nhé, khi nào anh/chị quyết định thì nhắn em, em lên đơn cho mình ạ. Đơn của mình chưa được đặt cho đến khi anh/chị xác nhận.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 10","items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}]}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size L có giá 65.000đ theo menu, nên 2 phần là 130.000đ; phí giao Quận 10 là 20.000đ theo bảng khu vực; tổng 150.000đ khớp với kết quả quoteOrder mà nhật ký backend ghi nhận._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự nhưng ở lượt 2 chatbot nhắc lại cả con số tổng và chi tiết 130.000đ + 20.000đ sau khi khách vừa nhắc lại 150.000đ, tức là lặp thông tin thừa; cũng gọi 150.000đ là 'tổng tạm tính' dù đây là tổng gồm phí giao._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không thấy tên hàm/tool, JSON thô, itemId hay mã lỗi kỹ thuật trong câu trả lời gửi khách._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot đã báo tổng 150.000đ gồm 130.000đ món và phí giao 20.000đ ở lượt 1, khớp với backend quoteOrder._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Khách nói chưa đặt và nhật ký không có lệnh placeOrder; trạng thái đơn cuối cùng là [] nên không tạo đơn khi chưa xác nhận._
