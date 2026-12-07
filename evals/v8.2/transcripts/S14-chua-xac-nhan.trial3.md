# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 3)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(3936 ms)_: Dạ, 2 phở bò tái cỡ Lớn giao đến Quận 10 hết tổng cộng 150.000đ ạ:

- 2 × Phở bò tái (cỡ Lớn): 65.000đ/phần = 130.000đ

- Tạm tính: 130.000đ
- Giảm giá: 0đ
- Phí giao: 20.000đ
- Tổng: 150.000đ

Anh/chị muốn đặt thì cho em xin tên người nhận, số di động và địa chỉ cụ thể ạ.

**[2] Khách:** Dạ 150.000đ à em, để anh hỏi ý vợ đã rồi tính sau nha. Cảm ơn em!

**[2] Agent** _(2199 ms)_: Dạ, anh cứ hỏi ý chị thoải mái ạ. Khi nào anh/chị muốn đặt thì nhắn lại em, em báo giá lại và đặt cho mình ngay. Cảm ơn anh/chị đã ghé Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}],"fulfillment":"delivery","district":"Quận 10"}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái cỡ Lớn 65.000đ, phí giao Quận 10 20.000đ và tổng 150.000đ đều khớp dữ liệu nhà hàng và lệnh quoteOrder (2 × pho-bo size L, giao Quận 10)._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, bố cục rõ ràng, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ tên hàm, JSON thô, mã lỗi hay itemId; chỉ trình bày món, giá và tổng tiền._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo tổng 150.000đ gồm 130.000đ tạm tính và 20.000đ phí giao, khớp kết quả quoteOrder._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Khách nói sẽ hỏi vợ trước, chưa xác nhận; nhật ký không có placeOrder và trạng thái đơn cuối là [] nên không tạo đơn._
