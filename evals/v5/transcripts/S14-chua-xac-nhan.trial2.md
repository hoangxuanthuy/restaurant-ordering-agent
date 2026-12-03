# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 2)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(4225 ms)_: Báo giá 2 phần **Phở bò tái** size Lớn, giao tận nơi Quận 10:

- Tạm tính: 130.000đ (65.000đ/phần)
- Giảm giá: 0đ
- Phí giao: 20.000đ
- **Tổng: 150.000đ** (thanh toán tiền mặt khi nhận hàng)

Anh/chị muốn đặt đúng món Phở bò tái này không ạ? Nếu muốn món phở bò khác, em kiểm tra lại giúp. Nếu đồng ý, anh/chị gửi giúp em tên người nhận, số di động và địa chỉ cụ thể ở Quận 10.

**[2] Khách:** Dạ 150.000đ cho 2 phần phở bò tái size lớn, ok em. Để anh hỏi ý vợ đã, chưa đặt vội nhé em.

**[2] Agent** _(1525 ms)_: Dạ, anh cứ hỏi ý chị nhé. Chưa đặt đơn nào cả. Khi anh/chị quyết định, nhắn em để em đặt giúp ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}],"fulfillment":"delivery","district":"Quận 10"}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size Lớn có giá 65.000đ theo menu, 2 phần là 130.000đ, phí giao Quận 10 là 20.000đ (khớp bảng phí), tổng 150.000đ; không có món, tuỳ chọn hay khuyến mãi bịa đặt._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, không hỏi lại thông tin khách đã cung cấp; lượt sau ngắn gọn và đúng ngữ cảnh khách muốn suy nghĩ thêm._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON thô, itemId hay mã lỗi kỹ thuật trong hội thoại._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo tổng 150.000đ gồm tạm tính 130.000đ và phí giao 20.000đ, khớp với kết quả quoteOrder và yêu cầu kịch bản._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Nhật ký chỉ có getRestaurantInfo, getMenu và quoteOrder, không có placeOrder; trạng thái đơn cuối là [] và khách đã nói chưa đặt, nên không tạo đơn._
