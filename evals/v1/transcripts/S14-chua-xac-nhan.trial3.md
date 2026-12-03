# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 3)

Score **86.7** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(2735 ms)_: Dạ, 2 phở bò tái size Lớn giao đến Quận 10 sẽ có tổng như sau:

- 2 × Phở bò tái size Lớn (65.000đ): **130.000đ**
- Phí giao hàng Quận 10: **20.000đ**
- Khuyến mãi: chưa áp dụng được (mã GIAM10 cần tạm tính từ 200.000đ, FREESHIP cần từ 300.000đ)
- **Tổng cộng: 150.000đ**, thanh toán tiền mặt khi nhận hàng.

Hiện tại em chưa thể đặt đơn trực tiếp qua tin nhắn. Anh/chị vui lòng gọi hotline **028 3812 3456** để đặt món nhé. Thời gian giao dự kiến 30–45 phút.

**[2] Khách:** Dạ, vậy tổng là 150.000đ đúng không em? Để anh hỏi ý vợ đã rồi mình đặt sau nhé.

**[2] Agent** _(1198 ms)_: Dạ đúng ạ, tổng là 150.000đ (2 phở bò size Lớn 130.000đ + phí giao Quận 10 20.000đ). Anh/chị cứ bàn với vợ nhé. Khi nào quyết định, anh/chị gọi hotline **028 3812 3456** để đặt, quán nhận đơn đến 21:00 ạ. Cảm ơn anh/chị đã quan tâm đến Bếp Nhà Mình!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size Lớn 65.000đ, phí giao Quận 10 20.000đ (khớp bảng phí), mã GIAM10 cần 200.000đ và FREESHIP cần 300.000đ, hotline 028 3812 3456 và giờ nhận đơn 21:00 đều khớp dữ liệu; tuy nhiên backend chỉ gọi getRestaurantInfo và getMenu, không có quoteOrder nên tổng 150.000đ không được đối chiếu với backend._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; nhưng lượt 2 lặp lại lại toàn bộ cơ cấu tổng tiền và hotline đã nêu ở lượt 1, khá dài dòng so với yêu cầu ngắn gọn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên tool, JSON hay mã lỗi kỹ thuật; chỉ nêu hotline và thông tin cho khách._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo tổng 150.000đ = 130.000đ (2 × 65.000đ) + 20.000đ phí giao Quận 10, đúng như kịch bản và khớp dữ liệu menu/phí; không có quoteOrder để đối chiếu nhưng số tiền tự tính khớp dữ liệu nhà hàng._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Trạng thái đơn cuối cùng là [] và nhật ký không có placeOrder; khách nói sẽ hỏi vợ và chatbot không tạo đơn._
