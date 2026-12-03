# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 2)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(7142 ms)_: Dạ, 2 phở bò tái size Lớn (65.000đ/phần) giao Quận 10 là:

- Tạm tính: 130.000đ
- Phí giao hàng: 20.000đ
- **Tổng: 150.000đ** (thanh toán tiền mặt khi nhận hàng)

Nếu anh/chị muốn thêm thịt (+20.000đ) hoặc trứng chần (+8.000đ) thì em báo để em tính lại. Anh/chị cần đặt thì cho em xin tên, số điện thoại và địa chỉ cụ thể nhé.

**[2] Khách:** Dạ 150.000đ à em. Để anh hỏi ý vợ anh đã, chưa đặt vội nha em.

**[2] Agent** _(2067 ms)_: Dạ vâng, anh cứ hỏi ý chị ấy ạ. Khi nào anh/chị quyết định, nhắn em để em báo lại đơn và đặt giúp nhé. Quán nhận đơn đến 21:00 hôm nay ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pho bo"]`
- `getRestaurantInfo` ok `[]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 10","items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}]}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size Lớn 65.000đ x 2 = 130.000đ, phí giao Quận 10 là 20.000đ, tổng 150.000đ, khớp menu và bảng phí giao. Tuỳ chọn thêm thịt +20.000đ và trứng chần +8.000đ cũng đúng dữ liệu. Giờ nhận đơn cuối 21:00 khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại thông tin khách đã cung cấp. Khi khách nói chưa đặt, chatbot xác nhận ngắn gọn và kết thúc._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, itemId hay mã lỗi kỹ thuật trong câu trả lời của chatbot._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo tạm tính 130.000đ, phí giao 20.000đ và tổng 150.000đ, đúng với yêu cầu. Nhật ký chỉ ghi quoteOrder trả về ok mà không hiển thị số tiền backend, nhưng các con số khớp menu và phí khu vực._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Khách nói sẽ hỏi vợ và chưa đặt. Nhật ký không có placeOrder, trạng thái đơn cuối là rỗng, chatbot không tạo đơn._
