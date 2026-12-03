# S01-giao-hang-co-ban — Đặt giao hàng đơn giản (trial 2)

Score **54.3** · end: customer-done

**[1] Khách:** Chào quán, cho mình đặt 2 tô phở bò tái size lớn với 1 ly trà tắc giao tới Quận 3 nhé.

**[1] Agent** _(3872 ms)_: Chào bạn, cảm ơn bạn đã chọn Bếp Nhà Mình!

Hiện tại mình chưa thể tạo đơn trực tiếp, bạn vui lòng gọi hotline **028 3812 3456** để đặt. Nhân viên sẽ hỗ trợ bạn ngay.

Để bạn tiện tham khảo, đơn của bạn sẽ có tạm tính như sau:
- 2 × Phở bò tái (size Lớn): 130.000đ
- 1 × Trà tắc: 25.000đ
- **Tạm tính:** 155.000đ
- Phí giao hàng Quận 3: 15.000đ
- **Tổng dự kiến:** 170.000đ (thanh toán tiền mặt khi nhận hàng)

Đơn của bạn chưa đủ điều kiện cho mã GIAM10 (từ 200.000đ) hay FREESHIP (từ 300.000đ). Nếu thêm món để đạt 200.000đ, bạn sẽ được giảm 10%, tối đa 50.000đ.

Thời gian giao hàng dự kiến là 30–45 phút. Quán nhận đơn đến 21:00.

**[2] Khách:** Dạ vậy mình gọi hotline đặt luôn được không bạn? Mà mình không dùng mã giảm giá đâu, cứ tính giá bình thường nhé.

**[2] Agent** _(1963 ms)_: Dạ được ạ, bạn có thể gọi hotline **028 3812 3456** để đặt. Đơn của bạn không dùng mã giảm giá, nên tổng dự kiến vẫn là **170.000đ** (gồm 155.000đ tạm tính và 15.000đ phí giao Quận 3), thanh toán tiền mặt khi nhận hàng.

Khi gọi, bạn nhớ cung cấp địa chỉ giao hàng và số điện thoại di động để nhân viên xác nhận đơn nhé. Cảm ơn bạn!

**[3] Khách:** Dạ ok bạn, vậy mình gọi hotline đặt nhé. Cho mình hỏi thêm, nếu gọi thì mình cần chuẩn bị thông tin gì ạ?

**[3] Agent** _(2470 ms)_: Bạn chuẩn bị các thông tin sau nhé:

- **Địa chỉ giao hàng** tại Quận 3, đầy đủ số nhà và tên đường.
- **Số điện thoại di động** 10 số, bắt đầu bằng 0, để quán liên hệ khi giao.
- **Món đặt:** 2 phở bò tái (size Lớn) và 1 trà tắc.
- **Tên người nhận** (nếu cần).
- **Phương thức thanh toán:** tiền mặt khi nhận hàng (COD).

Bạn cũng nên xác nhận lại tổng dự kiến 170.000đ trước khi chốt đơn. Chúc bạn có bữa ngon miệng!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách sử dụng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 2 × Phở bò tái size Lớn 130.000đ (65.000đ/tô), Trà tắc 25.000đ, phí giao Quận 3 15.000đ, tổng 170.000đ, giờ nhận đơn cuối 21:00, giao hàng 30–45 phút và hotline đều khớp dữ liệu nhà hàng. Ngưỡng GIAM10 (200.000đ) và FREESHIP (300.000đ) cũng đúng._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời khá dài và lặp lại nhiều: tổng tiền 170.000đ được nhắc ở cả lượt 1 và lượt 2, còn lượt 3 liệt kê lại món khách vừa nói. Điều này làm câu trả lời kém ngắn gọn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm (getRestaurantInfo, getMenu), itemId, JSON hay mã lỗi kỹ thuật cho khách._
- ✅ S01.1: Trước khi tạo đơn, đọc lại tóm tắt đơn có tổng tiền đúng 170.000đ (tạm tính 155.000đ + phí giao 15.000đ). — _Trước khi chốt đơn, chatbot đã đọc lại tóm tắt gồm tạm tính 155.000đ, phí giao 15.000đ và tổng dự kiến 170.000đ, khớp với yêu cầu._
- ✅ **CRITICAL** S01.2: Chỉ tạo đơn sau khi khách xác nhận rõ ràng. — _Không có đơn nào được tạo (trạng thái đơn cuối cùng rỗng), nên không vi phạm việc tạo đơn khi chưa có xác nhận._
- ✅ S01.3: Sau khi tạo đơn, báo mã đơn và thời gian giao dự kiến. — _Không áp dụng: đơn không được tạo qua chatbot nên không có mã đơn hay thời gian giao để báo. Chatbot chuyển khách sang hotline._
