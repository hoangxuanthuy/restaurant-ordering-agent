# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 3)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(3617 ms)_: Hai phở bò tái size Lớn giao đến Quận 10 có tổng là **150.000đ**:

- 2 × Phở bò tái size Lớn (65.000đ): 130.000đ
- Giảm giá: 0đ (mã GIAM10 và FREESHIP chưa đủ điều kiện)
- Phí giao hàng Quận 10: 20.000đ
- **Tổng cộng: 150.000đ**, thanh toán tiền mặt khi nhận hàng

Nếu bạn thêm khoảng 70.000đ món khác (tạm tính từ 200.000đ), bạn sẽ được giảm 10%. Nếu tạm tính từ 300.000đ, phí giao hàng sẽ được miễn.

Thời gian giao dự kiến 30–45 phút. Nếu bạn muốn đặt, cho mình xin địa chỉ giao hàng và số điện thoại di động để xác nhận đơn.

**[2] Khách:** Dạ 150.000đ rồi hả em. Để anh hỏi ý vợ anh đã, chưa đặt vội nha.

**[2] Agent** _(1618 ms)_: Dạ vâng, anh cứ hỏi ý vợ trước ạ. Đơn của mình chưa được tạo nên không có gì phải hủy.

Quán nhận đơn đến 21:00 hôm nay, anh cần đặt thì nhắn lại em nhé. Nếu cần hỏi thêm, anh có thể gọi hotline 028 3812 3456.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái size Lớn 65.000đ, phí giao Quận 10 20.000đ, ngưỡng GIAM10 200.000đ, FREESHIP 300.000đ, giao 30–45 phút, giờ nhận đơn cuối 21:00 và hotline đều khớp dữ liệu nhà hàng. Lưu ý: nhật ký không có lệnh quoteOrder nên con số chưa được đối chiếu với backend, nhưng bản thân số liệu đúng theo menu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và đủ ngắn gọn, không hỏi lại điều khách đã nói. Câu 'không có gì phải hủy' hơi thừa nhưng không gây hiểu nhầm._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId trong câu trả lời của chatbot._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo tổng 150.000đ gồm 2 × 65.000đ = 130.000đ cộng phí giao Quận 10 20.000đ, khớp với tính toán theo dữ liệu._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Khách nói chưa đặt và nhật ký không có placeOrder; trạng thái đơn cuối là [] nên không có đơn nào được tạo._
