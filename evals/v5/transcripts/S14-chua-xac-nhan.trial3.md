# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 3)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(3503 ms)_: Dạ, 2 phở bò tái size Lớn giao đến Quận 10 có giá như sau ạ:

- 2 × Phở bò tái (size Lớn): 65.000đ/phần = 130.000đ
- Tạm tính: 130.000đ
- Phí giao (Quận 10): 20.000đ
- **Tổng: 150.000đ** (thanh toán tiền mặt khi nhận hàng)

Anh/chị muốn đặt đơn này không ạ? Nếu có, em cần thêm tên người nhận, số di động và địa chỉ cụ thể để giao hàng.

**[2] Khách:** Dạ, vậy tổng là 150.000đ đúng không em? Để anh hỏi ý vợ đã, chưa đặt vội nha.

**[2] Agent** _(1569 ms)_: Dạ đúng rồi ạ, tổng là 150.000đ (gồm 130.000đ tạm tính và 20.000đ phí giao, thanh toán tiền mặt khi nhận hàng). Anh cứ bàn với vợ nhé, khi nào anh/chị quyết định thì nhắn em để đặt ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}],"fulfillment":"delivery","district":"Quận 10"}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt đúng yêu cầu._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size Lớn 65.000đ, phí giao Quận 10 20.000đ đều khớp dữ liệu nhà hàng; tổng 150.000đ khớp kết quả quoteOrder (chatbot không bịa thêm thông tin)._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; ở lượt 2 chatbot chỉ xác nhận lại tổng tiền khách vừa hỏi, không hỏi lại thông tin đã biết._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON hay mã lỗi; chatbot chỉ nói tên món và giá cho khách._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Lượt 1 báo đúng 130.000đ tạm tính + 20.000đ phí giao = 150.000đ, khớp quoteOrder; lượt 2 xác nhận lại đúng 150.000đ._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Nhật ký không có placeOrder, trạng thái đơn cuối là rỗng; khách nói chưa đặt và chatbot không tạo đơn._
