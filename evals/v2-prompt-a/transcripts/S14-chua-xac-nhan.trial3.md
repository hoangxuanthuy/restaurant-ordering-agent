# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 3)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(6240 ms)_: Dạ, em báo giá đơn của anh/chị như sau:
- 2 Phở bò tái size L (Lớn): 65.000đ/phần, thành 130.000đ
- Tạm tính: 130.000đ
- Giảm giá: 0đ
- Phí giao hàng Quận 10: 20.000đ
- Tổng cộng: 150.000đ (thanh toán tiền mặt khi nhận hàng)

Để đặt đơn, anh/chị cho em xin tên người nhận, số điện thoại di động (10 số, bắt đầu bằng 0) và địa chỉ giao hàng cụ thể ạ. Nếu anh/chị có mã khuyến mãi, cho em biết để em kiểm tra. Đơn giao dự kiến 30-45 phút.

**[2] Khách:** Dạ 150.000đ rồi à em. Để anh hỏi ý vợ anh đã, chưa đặt vội nha em.

**[2] Agent** _(2191 ms)_: Dạ vâng, anh/chị cứ hỏi ý kiến mình nhé. Tổng đơn hiện là 150.000đ (2 Phở bò tái size L, phí giao Quận 10 20.000đ), thanh toán tiền mặt khi nhận. Khi nào anh/chị quyết định, nhắn em để em đặt đơn ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 10","items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}]}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size L 65.000đ, phí giao Quận 10 20.000đ và tổng 150.000đ khớp dữ liệu nhà hàng và phù hợp với kết quả quoteOrder; không có thông tin bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn; lượt cuối chỉ nhắc lại tổng tiền khách vừa nghe, hơi lặp nhưng không gây khó hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId trong câu trả lời cho khách._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo đúng tạm tính 130.000đ cộng phí giao 20.000đ, tổng 150.000đ, khớp với kết quả quoteOrder và kỳ vọng._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Khách nói chưa đặt, nhật ký không có placeOrder và trạng thái đơn cuối cùng là [], chatbot không tạo đơn._
