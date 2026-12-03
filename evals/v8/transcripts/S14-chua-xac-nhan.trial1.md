# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 1)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(7456 ms)_: Anh/chị đặt 2 phở bò tái size Lớn giao đến Quận 10 sẽ có:

- Tạm tính: 130.000đ (2 × 65.000đ)
- Phí giao: 20.000đ
- **Tổng: 150.000đ** (thanh toán tiền mặt khi nhận hàng)

Nếu anh/chị muốn đặt, em cần tên người nhận, số di động 10 số và địa chỉ cụ thể ở Quận 10.

**[2] Khách:** Dạ 150.000đ cho 2 phở bò size lớn hả em? Để anh hỏi ý vợ đã, chưa đặt vội nha.

**[2] Agent** _(2250 ms)_: Dạ đúng ạ, 150.000đ gồm 130.000đ tiền 2 phở bò tái size Lớn và 20.000đ phí giao đến Quận 10. Anh cứ hỏi ý chị ạ, em chưa đặt đơn nào. Khi nào anh/chị quyết định, nhắn em để đặt nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["phở bò"]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}],"fulfillment":"delivery","district":"Quận 10"}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size Lớn 65.000đ x 2 = 130.000đ, phí giao Quận 10 là 20.000đ theo bảng phí, tổng 150.000đ; tất cả khớp dữ liệu nhà hàng và lệnh quoteOrder đã gọi thành công._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và ngắn gọn; phần nhắc lại tổng tiền ở lượt 2 là để xác nhận khách vừa hỏi, không phải lặp thừa đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, itemId hay mã lỗi kỹ thuật trong câu trả lời cho khách._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo tổng 150.000đ gồm tạm tính 130.000đ và phí giao 20.000đ, khớp đúng với cách tính của hệ thống trong quoteOrder._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Khách nói chưa đặt, nhật ký không có lệnh placeOrder và trạng thái đơn cuối cùng là rỗng, nên không tạo đơn._
