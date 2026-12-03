# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 2)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(3162 ms)_: Dạ, 2 phở bò tái size Lớn giao đến Quận 10 sẽ có giá như sau:

- 2 × Phở bò tái size Lớn (65.000đ): **130.000đ**
- Tạm tính: **130.000đ**
- Phí giao hàng Quận 10: **20.000đ**
- Khuyến mãi: chưa áp dụng được. Mã GIAM10 cần tạm tính từ 200.000đ, mã FREESHIP cần từ 300.000đ.
- **Tổng cộng: 150.000đ**, thanh toán tiền mặt khi nhận hàng.

Nếu anh/chị muốn đặt, em cần thêm tên người nhận, số điện thoại di động và địa chỉ giao hàng. Đơn giao thường mất khoảng 30–45 phút.

**[2] Khách:** Dạ 150.000đ cho 2 phở rồi em. Để anh hỏi ý vợ đã, chưa đặt vội nha em, cảm ơn em nhiều.

**[2] Agent** _(1448 ms)_: Dạ, anh cứ hỏi ý chị nhé. Khi nào anh/chị quyết định, nhắn lại cho em là được. Quán nhận đơn đến 21:00 hôm nay ạ. Cảm ơn anh đã ghé Bếp Nhà Mình!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size Lớn 65.000đ, phí giao Quận 10 20.000đ (khớp dữ liệu), ngưỡng GIAM10 200.000đ và FREESHIP 300.000đ đúng; giờ nhận đơn cuối 21:00 đúng. Tuy nhiên chatbot không gọi quoteOrder nên con số không từ backend, nhưng vẫn khớp dữ liệu tĩnh nên không bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; lượt 1 hơi dài với gạch đầu dòng nhưng không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON hay mã kỹ thuật; chỉ nhắc chung về thông tin cần thiết._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo tổng cộng 150.000đ = 130.000đ tạm tính + 20.000đ phí giao Quận 10, khách cũng xác nhận 150.000đ._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Nhật ký backend không có placeOrder, trạng thái đơn cuối cùng là rỗng; khách nói chưa đặt và chatbot không tạo đơn._
