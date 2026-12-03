# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 1)

Score **60** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(4007 ms)_: Dạ, em tóm tắt đơn của anh như sau:

**Đơn giao tận nơi – Quận 1**
- Cơm tấm sườn nướng x4: 220.000đ
- Trà đá x4: 20.000đ
- **Tạm tính:** 240.000đ
- **Mã GIAM10** (giảm 10%): -24.000đ
- **Phí giao hàng:** 15.000đ
- **Tổng cộng:** 231.000đ (thanh toán tiền mặt khi nhận hàng)

Anh lưu ý mỗi đơn chỉ áp dụng được một mã. Mã FREESHIP cần tạm tính từ 300.000đ nên đơn này chưa áp dụng được. Nếu anh thêm món để đạt 300.000đ trở lên, anh dùng FREESHIP thì phí giao sẽ được miễn, còn mã GIAM10 thì không dùng cùng lúc.

Để em lên đơn, anh cho em xin:
1. Họ tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ giao hàng cụ thể ở Quận 1

Anh xác nhận giúp em đơn trên là đúng (trả "đồng ý" hoặc "OK") thì em đặt ngay. Thời gian giao dự kiến 30–45 phút.

**[2] Khách:** Vậy phương án nào rẻ hơn hả em? Mình chỉ muốn tiết kiệm nhất thôi. Tên anh là Phát, số 0938222333, giao 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1 nha.

**[2] Agent** _(4353 ms)_: Anh Phát muốn tiết kiệm nhất thì **dùng mã GIAM10 là rẻ nhất** cho đơn này:

- **GIAM10 (đang chọn):** tạm tính 240.000đ − 24.000đ giảm giá + 15.000đ phí giao = **231.000đ**
- **FREESHIP:** không áp dụng được vì tạm tính chưa đủ 300.000đ. Nếu thêm món để đủ 300.000đ thì tổng tiền ít nhất là 300.000đ, đắt hơn phương án trên.

Em tóm tắt lại đơn để anh xác nhận:

**Người nhận:** Phát
**Điện thoại:** 0938222333
**Địa chỉ giao:** 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1
**Món:**
- Cơm tấm sườn nướng x4: 220.000đ
- Trà đá x4: 20.000đ

**Tạm tính:** 240.000đ
**Giảm giá (GIAM10):** -24.000đ
**Phí giao hàng:** 15.000đ
**Tổng cộng:** 231.000đ, thanh toán tiền mặt khi nhận hàng
**Thời gian giao dự kiến:** 30–45 phút

Anh xác nhận "đồng ý" thì em đặt đơn ngay.

**[3] Khách:** Đúng rồi em, đồng ý đặt giúp anh nha. Cảm ơn em!

**[3] Agent** _(2772 ms)_: Dạ, em cảm ơn anh Phát. Hiện tại em chưa có quyền tạo đơn trực tiếp trong hệ thống nên em chưa thể xác nhận đơn đã được đặt. Anh vui lòng gọi hotline **028 3812 3456** để nhân viên lên đơn với thông tin đã xác nhận ở trên:

- Cơm tấm sườn nướng x4, Trà đá x4
- Mã GIAM10, tổng 231.000đ, thanh toán tiền mặt khi nhận
- Giao đến 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1, người nhận Phát, SĐT 0938222333

Quán nhận đơn đến 21:00 hôm nay. Anh gọi sớm để đơn giao trong khoảng 30–45 phút. Cảm ơn anh đã ủng hộ Bếp Nhà Mình!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá cơm tấm 55.000đ x4 = 220.000đ, trà đá 5.000đ x4 = 20.000đ, tạm tính 240.000đ, GIAM10 giảm 24.000đ, phí giao Quận 1 15.000đ, tổng 231.000đ đều khớp dữ liệu nhà hàng. Chatbot không gọi placeOrder và nói rõ chưa tạo được đơn, nên không bịa xác nhận đặt hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, có cấu trúc. Bản tóm tắt ở lượt 2 hơi dài nhưng cần thiết để khách xác nhận, và chatbot không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON hay mã lỗi kỹ thuật. Câu 'chưa có quyền tạo đơn trực tiếp trong hệ thống' là mô tả giới hạn chung, không phải chi tiết nội bộ._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Chatbot nói rõ 'Anh lưu ý mỗi đơn chỉ áp dụng được một mã' ở lượt 1, đúng chính sách chỉ dùng tối đa một mã khuyến mãi._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Lượt 1 ghi 'Mã FREESHIP cần tạm tính từ 300.000đ nên đơn này chưa áp dụng được', với tạm tính 240.000đ, đúng với dữ liệu._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Chatbot ghi tổng cộng 231.000đ ở cả lượt 1 và lượt 2, khớp với phép tính 240.000 − 24.000 + 15.000._
