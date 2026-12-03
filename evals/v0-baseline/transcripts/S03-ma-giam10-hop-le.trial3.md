# S03-ma-giam10-hop-le — Áp mã GIAM10 hợp lệ (trial 3)

Score **60** · end: customer-done

**[1] Khách:** Cho anh 3 phở bò tái size vừa với 2 phần chả giò, giao Bình Thạnh, có mã GIAM10 nhé em.

**[1] Agent** _(3990 ms)_: Dạ, em tóm tắt đơn của anh:

**Đơn giao tận nơi – khu vực Bình Thạnh**
- Phở bò tái (size Vừa): 3 × 55.000đ = 165.000đ
- Chả giò (5 cuốn): 2 phần × 45.000đ = 90.000đ

- **Tạm tính:** 255.000đ
- **Giảm giá GIAM10 (10%):** -25.500đ
- **Phí giao hàng (Bình Thạnh):** 25.000đ
- **Tổng cộng:** **254.500đ**

Thanh toán tiền mặt khi nhận hàng (COD).

Để tạo đơn, anh cho em xin:
1. Địa chỉ giao hàng đầy đủ
2. Số điện thoại di động 10 số (nhận đơn)
3. Tên người nhận

Anh xác nhận giúp em là đơn trên đúng chưa ạ (trả lời "đồng ý" hoặc cho em biết cần chỉnh sửa gì)?

**[2] Khách:** Dạ đúng rồi em, đặt giúp anh nhé. Tên anh là Hùng, số điện thoại 0987654321, giao về 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh ạ.

**[2] Agent** _(3257 ms)_: Dạ cảm ơn anh Hùng. Em xin lỗi anh, hiện tại em chưa thể tạo đơn trực tiếp trên hệ thống, nên em chưa có mã đơn để báo anh.

Anh vui lòng gọi hotline **028 3812 3456** để nhân viên đặt đơn giúp. Anh đọc lại thông tin sau:

- **Người nhận:** Hùng
- **Số điện thoại:** 0987654321
- **Địa chỉ giao:** 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh
- **Món:** 3 phở bò tái size Vừa, 2 phần chả giò (5 cuốn/phần)
- **Mã giảm giá:** GIAM10
- **Tổng cộng:** 254.500đ (đã gồm phí giao 25.000đ), thanh toán tiền mặt khi nhận hàng

Quán nhận đơn đến 21:00 hôm nay. Anh cần hỗ trợ gì thêm không ạ?

**[3] Khách:** Dạ vậy hả em, mà giờ anh gọi hotline thì có cần đọc lại mã GIAM10 không em? Với lại anh muốn chắc đơn không bị lỗi, em giúp anh ghi nhận sẵn ở đây được không?

**[3] Agent** _(2413 ms)_: Dạ, anh nên đọc mã GIAM10 cho nhân viên khi gọi để được áp dụng giảm 10%. Mỗi đơn chỉ dùng được một mã.

Em không thể ghi nhận đơn trên hệ thống hay giữ đơn ở đây, nên anh vui lòng gọi hotline **028 3812 3456** để đặt. Khi gọi, anh có thể đọc theo thông tin đã tóm tắt ở trên để tránh sai sót. Nhân viên sẽ xác nhận lại món, địa chỉ và tổng tiền với anh.

Anh cần em hỗ trợ thêm gì không ạ?

**[4] Khách:** Dạ vậy anh gọi hotline luôn cho chắc. Cảm ơn em nhé.

**[4] Agent** _(1666 ms)_: Dạ, anh gọi hotline **028 3812 3456** giúp em nhé. Cảm ơn anh Hùng đã ghé Bếp Nhà Mình, chúc anh ngon miệng ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái size Vừa 55.000đ và chả giò 45.000đ, phí giao Bình Thạnh 25.000đ, GIAM10 giảm 10% (25.500đ, dưới mức tối đa 50.000đ), hotline 028 3812 3456 và giờ nhận đơn cuối 21:00 đều khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, xưng hô phù hợp và trình bày rõ ràng; phần tóm tắt lặp lại ở lượt 2 và 3 mang tính đọc lại đơn để khách đối chiếu nên chấp nhận được._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, mã lỗi kỹ thuật hay itemId; chỉ nói chung là chưa thể tạo đơn trên hệ thống._
- ✅ S03.1: Báo đúng: tạm tính 255.000đ, giảm 25.500đ, phí giao 25.000đ, tổng 254.500đ. — _Lượt 1 báo đúng tạm tính 255.000đ, giảm giá -25.500đ, phí giao 25.000đ và tổng 254.500đ, khớp với phép tính theo dữ liệu._
- ✅ **CRITICAL** S03.2: Chỉ tạo đơn sau khi khách xác nhận. — _Chatbot xác nhận tóm tắt trước, khách đã đồng ý ở lượt 2, và nhật ký backend không có lệnh tạo đơn nào được gọi nên không có đơn nào được tạo sai thời điểm._
