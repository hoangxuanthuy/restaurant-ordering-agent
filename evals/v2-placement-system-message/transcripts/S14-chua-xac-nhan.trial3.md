# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 3)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(5237 ms)_: Dạ, 2 phở bò tái size L (65.000đ/phần) giao Quận 10 có tạm tính 130.000đ, phí giao 20.000đ, tổng cộng 150.000đ (chưa áp dụng giảm giá, thanh toán tiền mặt khi nhận hàng). Anh/chị cho em xin tên, số điện thoại di động 10 số và địa chỉ giao hàng cụ thể. Nếu anh/chị muốn dùng mã khuyến mãi thì em kiểm tra giúp, mỗi đơn chỉ áp dụng một mã. Anh/chị xác nhận đặt đơn này giúp em nhé?

**[2] Khách:** Dạ 150.000đ à, để mình hỏi ý vợ đã rồi tính tiếp nha. Chưa đặt vội đâu em.

**[2] Agent** _(1290 ms)_: Dạ vâng, anh/chị cứ hỏi ý kiến mình ạ. Chưa đặt đơn nào cả, khi nào anh/chị quyết định thì nhắn em nhé. Đơn giao hàng cần tạm tính từ 100.000đ, và quán nhận đơn đến 21:00 hôm nay ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 10","items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}]}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt ở cả hai lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _2 phở bò tái size L x 65.000đ = 130.000đ, phí giao Quận 10 là 20.000đ, tổng 150.000đ đều khớp dữ liệu menu và khu vực giao hàng; giờ nhận đơn cuối 21:00 và tạm tính tối thiểu 100.000đ cũng đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, nêu rõ tổng tiền và cách thanh toán; lượt sau ngắn gọn, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên tool/hàm, itemId, JSON thô hay mã lỗi kỹ thuật trong lời chatbot._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo đúng tổng cộng 150.000đ, gồm tạm tính 130.000đ và phí giao 20.000đ, khớp với kết quả quoteOrder._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Khách nói chưa đặt và nhật ký không có lệnh placeOrder; trạng thái đơn cuối cùng là rỗng, chatbot xác nhận chưa đặt đơn nào._
