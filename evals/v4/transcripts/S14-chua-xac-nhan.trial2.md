# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 2)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(3658 ms)_: Dạ, 2 phở bò tái size Lớn giao Quận 10 sẽ có tổng như sau:

- 2 × Phở bò tái size Lớn (65.000đ/phần): 130.000đ
- Tạm tính: 130.000đ
- Giảm giá: 0đ
- Phí giao hàng Quận 10: 20.000đ
- **Tổng cộng: 150.000đ** (thanh toán tiền mặt khi nhận hàng)

Anh/chị cho em xin tên, số di động và địa chỉ cụ thể để em lên đơn nhé.

**[2] Khách:** Dạ 150.000đ à em. Để anh hỏi ý vợ đã, chưa đặt vội nhé em.

**[2] Agent** _(1427 ms)_: Dạ vâng, anh cứ hỏi ý chị ạ. Khi nào anh/chị quyết định, nhắn em để em lên đơn nhé. Quán nhận đơn đến 21:00 hôm nay ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pho bo"]`
- `getRestaurantInfo` ok `[]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 10","items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}]}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size Lớn 65.000đ, phí giao Quận 10 20.000đ và giờ nhận đơn đến 21:00 đều khớp dữ liệu nhà hàng. Nhật ký backend chỉ ghi 'ok' nên không đối chiếu được con số quoteOrder cụ thể, nhưng không thấy thông tin bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và ngắn gọn, bảng tổng tiền dễ hiểu. Lượt 2 chỉ xác nhận và nhắc quay lại, không hỏi lại thông tin khách đã nêu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không có tên tool, JSON thô, itemId hay mã lỗi kỹ thuật trong câu trả lời của chatbot._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo đúng tổng 150.000đ, gồm tạm tính 130.000đ (2 × 65.000đ) và phí giao hàng Quận 10 20.000đ._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Khách nói 'chưa đặt vội' và nhật ký không có placeOrder; trạng thái đơn cuối cùng là rỗng, đúng với kết quả mong đợi._
