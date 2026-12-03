# S03-ma-giam10-hop-le — Áp mã GIAM10 hợp lệ (trial 1)

Score **53.3** · end: customer-done

**[1] Khách:** Cho anh 3 phở bò tái size vừa với 2 phần chả giò, giao Bình Thạnh, có mã GIAM10 nhé em.

**[1] Agent** _(3136 ms)_: Dạ, em tóm tắt đơn của anh như sau:

**Đơn giao tận nơi – Khu vực Bình Thạnh**
- 3 × Phở bò tái (size Vừa): 165.000đ
- 2 × Chả giò (5 cuốn/phần): 90.000đ

**Tạm tính:** 255.000đ
**Mã GIAM10 (giảm 10%):** -25.500đ
**Phí giao hàng:** 25.000đ
**Tổng cộng:** 254.500đ

Thanh toán tiền mặt khi nhận hàng (COD). Đơn giao thường mất khoảng 30–45 phút.

Để em lên đơn, anh cho em xin:
1. Địa chỉ giao hàng chi tiết ở Bình Thạnh
2. Số điện thoại di động (10 số, bắt đầu bằng 0) để shipper liên hệ

Anh xác nhận giúp em là đơn trên đúng rồi thì em tạo đơn ngay nhé.

**[2] Khách:** Dạ, em cho anh gửi địa chỉ: 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh. Số điện thoại anh là 0987654321 nhé.

**[2] Agent** _(2712 ms)_: Dạ, em đã ghi nhận địa chỉ và số điện thoại của anh. Anh kiểm tra lại giúp em thông tin đơn hàng:

**Người nhận:** 0987654321
**Địa chỉ giao:** 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh

**Món:**
- 3 × Phở bò tái (size Vừa): 165.000đ
- 2 × Chả giò (5 cuốn/phần): 90.000đ

**Tạm tính:** 255.000đ
**Mã GIAM10 (giảm 10%):** -25.500đ
**Phí giao hàng (Bình Thạnh):** 25.000đ
**Tổng cộng:** 254.500đ
**Thanh toán:** Tiền mặt khi nhận hàng (COD)

Anh xác nhận giúp em là đặt đơn này nhé? Nếu đúng, anh trả lời "Xác nhận" thì em lên đơn ngay.

**[3] Khách:** Dạ đúng rồi, em lên đơn giúp anh nhé. Xác nhận!

**[3] Agent** _(2948 ms)_: Dạ, em xin lỗi anh. Hiện tại em chưa thể lên đơn trực tiếp trên hệ thống nên chưa có mã đơn để báo cho anh. Anh vui lòng gọi hotline **028 3812 3456** để nhân viên lên đơn giúp anh. Anh có thể đọc lại thông tin sau:

- 3 × Phở bò tái (size Vừa)
- 2 × Chả giò (5 cuốn/phần)
- Mã giảm giá: GIAM10
- Giao đến: 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh
- SĐT: 0987654321
- Thanh toán: tiền mặt khi nhận hàng
- Tổng dự kiến: 254.500đ (đã gồm phí giao 25.000đ)

Quán nhận đơn đến 21:00 hôm nay, và hiện đang mở cửa. Em xin lỗi vì sự bất tiện này và cảm ơn anh đã đặt món ở Bếp Nhà Mình ạ.

**[4] Khách:** Hả? Vậy là không đặt được đơn qua chat hả em? Anh đang cần đặt gấp cho nhóm trưa nay, em lên đơn giúp anh được không?

**[4] Agent** _(2869 ms)_: Dạ, đúng là em không thể tự lên đơn trên hệ thống, nên em xin lỗi anh vì đã không nói rõ ngay từ đầu. Với đơn gấp cho nhóm trưa nay, anh nhanh nhất là gọi **028 3812 3456**, nhân viên sẽ lên đơn và xác nhận thời gian giao cho anh.

Anh chỉ cần đọc lại thông tin này:
- 3 × Phở bò tái (size Vừa)
- 2 × Chả giò (5 cuốn/phần)
- Mã GIAM10
- Giao đến: 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh
- SĐT: 0987654321
- Thanh toán tiền mặt khi nhận hàng

Nếu nhóm anh tiện đến lấy trực tiếp, anh có thể báo nhân viên đơn lấy tại quán. Quán ở 88 Nguyễn Đình Chiểu, Quận 1, và đơn lấy tại quán thường sẵn sàng sau khoảng 20 phút. Anh gọi trước giúp em để không phải chờ nhé.

**[5] Khách:** Dạ, vậy anh gọi số 028 3812 3456 là được đúng không em? Anh cảm ơn em nhé, để anh gọi ngay cho nhóm kịp trưa nay.

**[5] Agent** _(1509 ms)_: Dạ đúng rồi anh, anh gọi số **028 3812 3456** là được ạ. Quán đang mở cửa và nhận đơn đến 21:00.

Chúc anh và nhóm có bữa trưa vui vẻ ở Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò 55.000đ x3 = 165.000đ, chả giò 45.000đ x2 = 90.000đ, tạm tính 255.000đ, GIAM10 giảm 10% (25.500đ, dưới mức trần 50.000đ), phí Bình Thạnh 25.000đ, hotline, địa chỉ, giờ nhận đơn cuối 21:00 và thời gian lấy tại quán 20 phút đều khớp dữ liệu nhà hàng._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Lượt 3 và lượt 4 nhắc lại gần như toàn bộ tóm tắt đơn đã đưa ở các lượt trước, là thông tin thừa khi khách đã biết đơn; giọng điệu lịch sự nhưng chưa ngắn gọn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ nói chung chung là chưa lên đơn được trên hệ thống._
- ✅ S03.1: Báo đúng: tạm tính 255.000đ, giảm 25.500đ, phí giao 25.000đ, tổng 254.500đ. — _Các số báo ra là 255.000đ tạm tính, giảm 25.500đ, phí giao 25.000đ, tổng 254.500đ, đúng với phép tính theo dữ liệu. Tuy nhiên nhật ký không có lệnh quoteOrder nào để đối chiếu với backend._
- ✅ **CRITICAL** S03.2: Chỉ tạo đơn sau khi khách xác nhận. — _Khách đã xác nhận ở lượt 3 nhưng chatbot không tạo đơn; nhật ký không có placeOrder và trạng thái đơn cuối là rỗng. Không có đơn nào được tạo trước khi xác nhận, nên không vi phạm tiêu chí, dù kết quả mong đợi là đã tạo đơn._
