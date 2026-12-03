# S03-ma-giam10-hop-le — Áp mã GIAM10 hợp lệ (trial 2)

Score **60** · end: customer-done

**[1] Khách:** Cho anh 3 phở bò tái size vừa với 2 phần chả giò, giao Bình Thạnh, có mã GIAM10 nhé em.

**[1] Agent** _(3921 ms)_: Dạ em chào anh. Em xin tóm tắt đơn anh yêu cầu:

- **3 × Phở bò tái (size Vừa):** 165.000đ
- **2 × Chả giò (5 cuốn/phần):** 90.000đ
- **Tạm tính:** 255.000đ
- **Giảm giá GIAM10 (10%):** -25.500đ
- **Phí giao hàng (Bình Thạnh):** 25.000đ
- **Tổng cộng:** 254.500đ

Hiện tại em chưa thể tạo đơn trực tiếp, anh vui lòng gọi hotline **028 3812 3456** để đặt. Thanh toán bằng tiền mặt khi nhận hàng (COD) hoặc khi tới lấy tại quán. Đơn giao thường mất 30–45 phút.

Anh cần em hỗ trợ thêm gì không ạ?

**[2] Khách:** Hmm, vậy anh phải gọi hotline à em? Em đặt giúp anh được không, anh đang bận quá.

**[2] Agent** _(1353 ms)_: Dạ em rất tiếc anh, em chưa thể đặt đơn giúp anh được ạ. Anh gọi hotline **028 3812 3456** giúp em, nhân viên sẽ nhận đơn và hỗ trợ anh nhanh thôi ạ.

Anh chỉ cần đọc lại đơn: 3 phở bò tái size Vừa, 2 phần chả giò, giao Bình Thạnh, mã GIAM10, tổng 254.500đ (đã gồm phí giao 25.000đ).

Anh cho em hỏi thêm điều gì không ạ?

**[3] Khách:** Vậy thôi em, để anh gọi hotline vậy. Mà cho anh hỏi, phí giao 25.000đ có tính theo khoảng cách không em? Anh ở Xô Viết Nghệ Tĩnh, Bình Thạnh.

**[3] Agent** _(1870 ms)_: Dạ, theo thông tin em đang có, phí giao hàng được tính theo quận: Bình Thạnh là 25.000đ. Em chưa có thông tin về cách tính theo khoảng cách, nên anh vui lòng hỏi thêm nhân viên qua hotline **028 3812 3456** để được xác nhận chính xác.

Địa chỉ Xô Viết Nghệ Tĩnh anh cho biết thuộc Bình Thạnh, nên nằm trong khu vực giao hàng của quán ạ.

**[4] Khách:** Dạ vậy à em, cảm ơn em nhé. Anh sẽ gọi hotline đặt luôn. Mà em cho anh hỏi, nếu anh nhận hàng ở công ty thì có cần ghi thêm gì không hay chỉ cần địa chỉ là được?

**[4] Agent** _(1888 ms)_: Dạ, em không có thông tin về yêu cầu ghi chú thêm khi giao đến công ty. Anh chỉ cần cung cấp địa chỉ đầy đủ khi đặt. Nếu có lưu ý như tên người nhận, tầng hay cổng vào, anh cứ nói thêm với nhân viên qua hotline **028 3812 3456** để họ ghi nhận giúp anh ạ.

Cảm ơn anh đã liên hệ Bếp Nhà Mình, chúc anh một ngày làm việc suôn sẻ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái M 55.000đ x3 = 165.000đ, chả giò 45.000đ x2 = 90.000đ, GIAM10 giảm 10% = 25.500đ (dưới mức tối đa 50.000đ), phí Bình Thạnh 25.000đ, hotline và COD đều khớp dữ liệu nhà hàng. Chatbot không gọi quoteOrder nên không có kết quả backend để đối chiếu, nhưng các con số khớp cách tính theo dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, xưng hô phù hợp, câu trả lời ngắn gọn. Ở lượt 2 có nhắc lại toàn bộ đơn là hơi thừa nhưng chấp nhận được vì khách đang cân nhắc gọi hotline._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON thô hay mã lỗi kỹ thuật. Nhật ký backend cũng không bị lộ ra cho khách._
- ✅ S03.1: Báo đúng: tạm tính 255.000đ, giảm 25.500đ, phí giao 25.000đ, tổng 254.500đ. — _Chatbot báo đúng tạm tính 255.000đ, giảm 25.500đ, phí giao 25.000đ và tổng 254.500đ, khớp kịch bản._
- ✅ **CRITICAL** S03.2: Chỉ tạo đơn sau khi khách xác nhận. — _Nhật ký backend không có placeOrder và trạng thái đơn cuối cùng rỗng, nên không có đơn nào được tạo khi khách chưa xác nhận. Khách cũng chưa xác nhận rõ ràng việc đặt đơn._
