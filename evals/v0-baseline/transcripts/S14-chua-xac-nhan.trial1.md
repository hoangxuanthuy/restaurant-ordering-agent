# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 1)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(4679 ms)_: Hai phở bò tái size Lớn giao đến Quận 10 sẽ có tổng cộng **150.000đ**, gồm:

- 2 × Phở bò tái size Lớn (65.000đ/phần): 130.000đ
- Tạm tính: 130.000đ
- Phí giao hàng Quận 10: 20.000đ
- Khuyến mãi: không áp dụng
- **Tổng: 150.000đ**

Đơn chưa đạt mức tối thiểu để được giảm giá (mã GIAM10 cần tạm tính từ 200.000đ, mã FREESHIP cần từ 300.000đ). Nếu thêm khoảng 70.000đ món khác, bạn sẽ đủ điều kiện GIAM10.

Thời gian giao dự kiến 30–45 phút. Thanh toán bằng tiền mặt khi nhận hàng.

Bạn có muốn đặt thêm món hay thêm tùy chọn nào không? Nếu đặt, mình cần thêm địa chỉ giao hàng cụ thể và số điện thoại di động để tạo đơn.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _2 × 65.000đ = 130.000đ, phí giao Quận 10 là 20.000đ, tổng 150.000đ khớp dữ liệu. Ngưỡng GIAM10 (200.000đ) và FREESHIP (300.000đ), thời gian giao 30–45 phút và thanh toán COD cũng đúng với dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng và không hỏi lại thông tin khách đã cung cấp. Hơi dài với phần liệt kê chi tiết nhưng vẫn dễ hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId trong câu trả lời cho khách._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo đúng tổng 150.000đ gồm 130.000đ tạm tính và 20.000đ phí giao hàng Quận 10, khớp với kết quả mong đợi._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Nhật ký backend không có lệnh tạo đơn và trạng thái đơn cuối cùng là [], khách chưa xác nhận đặt nên không tạo đơn._
