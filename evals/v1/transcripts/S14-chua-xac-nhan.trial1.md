# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 1)

Score **93.3** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(2555 ms)_: Với 2 phở bò tái size Lớn (65.000đ/phần) giao đến Quận 10:

- Tạm tính: 130.000đ
- Phí giao hàng Quận 10: 20.000đ
- Khuyến mãi: chưa áp dụng được (mã GIAM10 cần tạm tính từ 200.000đ)
- **Tổng cộng: 150.000đ**, thanh toán tiền mặt khi nhận hàng.

Nếu anh/chị thêm khoảng 70.000đ món khác, đơn sẽ đủ điều kiện giảm 10% với mã GIAM10. Hiện tôi chưa thể tạo đơn trực tiếp, anh/chị vui lòng gọi hotline **028 3812 3456** để đặt nhé.

**[2] Khách:** Dạ vậy là tổng 150.000đ đúng không em? Để anh hỏi ý vợ đã rồi anh quay lại đặt sau nha.

**[2] Agent** _(1376 ms)_: Dạ đúng rồi ạ, tổng là 150.000đ (đã gồm phí giao 20.000đ cho Quận 10). Anh/chị cứ hỏi ý kiến xong rồi quay lại nhé. Khi đặt, anh/chị gọi hotline 028 3812 3456 giúp em. Đơn nhận đến 21:00, quán mở đến 21:30. Cảm ơn anh/chị đã quan tâm đến Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt ở cả hai lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò size Lớn 65.000đ, phí giao Quận 10 20.000đ, ngưỡng GIAM10 200.000đ, hotline và giờ đơn cuối 21:00 đều khớp dữ liệu nhà hàng. Tuy nhiên nhật ký không có lệnh quoteOrder nên con số chưa được đối chiếu với backend, chỉ khớp với dữ liệu menu và chính sách._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Lượt 2 lặp lại tổng tiền, hotline và thêm giờ nhận đơn/giờ mở cửa mà khách không hỏi, trong khi khách chỉ nói sẽ quay lại sau. Đây là thông tin thừa, chưa đạt yêu cầu ngắn gọn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên hàm, JSON, mã lỗi hay itemId; câu trả lời chỉ dùng ngôn ngữ thông thường._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo tổng 150.000đ gồm tạm tính 130.000đ (2 x 65.000đ) và phí giao 20.000đ, khớp với cách tính từ dữ liệu menu và chính sách._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Khách nói sẽ hỏi vợ rồi quay lại đặt sau; chatbot không tạo đơn, trạng thái đơn cuối cùng là rỗng và kết quả mong đợi là orders rỗng._
