# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(5545 ms)_: Em báo giá được rồi ạ. Anh chỉ dùng được một mã cho mỗi đơn nên em không áp cả hai được:

- **Mã GIAM10:** Đơn tạm tính 240.000đ, giảm 24.000đ, phí giao 15.000đ, **tổng 231.000đ**.
- **Mã FREESHIP:** Không áp dụng được vì cần tạm tính từ 300.000đ. Nếu không dùng mã, tổng là 255.000đ (phí giao 15.000đ).

Anh muốn dùng mã nào ạ? Nếu anh muốn dùng FREESHIP, anh có thể thêm món để tạm tính đạt 300.000đ.

Để đặt đơn, em cần thêm:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể ở Quận 1

Anh thanh toán tiền mặt khi nhận hàng nhé.

**[2] Khách:** Vậy anh chọn GIAM10 nha, đơn 231.000đ là rẻ nhất rồi. Tên anh là Phát, số 0938222333, giao tới 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1 em nhé.

**[2] Agent** _(3394 ms)_: Anh Phát xác nhận lại giúp em đơn sau nhé:

- **Món:** 4 × Cơm tấm sườn nướng (55.000đ/phần) = 220.000đ
- **Món:** 4 × Trà đá (5.000đ/phần) = 20.000đ
- **Tạm tính:** 240.000đ
- **Giảm giá (GIAM10):** -24.000đ
- **Phí giao:** 15.000đ
- **Tổng:** 231.000đ, thanh toán tiền mặt khi nhận hàng
- **Hình thức:** Giao tận nơi
- **Người nhận:** Phát, 0938222333
- **Địa chỉ:** 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1

Anh xác nhận để em đặt đơn nhé?

**[3] Khách:** Đúng rồi em, đặt giúp anh nha. Cảm ơn em!

**[3] Agent** _(5288 ms)_: Đơn của anh Phát đã được tạo ạ. Mã đơn là **BNM-1001**, đang chờ xác nhận.

- 4 × Cơm tấm sườn nướng, 4 × Trà đá
- Tổng: 231.000đ, thanh toán tiền mặt khi nhận hàng
- Giao đến 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1, dự kiến 30–45 phút

Cảm ơn anh đã đặt tại Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}],"fulfillment":"delivery","district":"Quận 1","promoCode":"GIAM10"}]`
- `quoteOrder` error `[{"items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}],"fulfillment":"delivery","district":"Quận 1","promoCode":"FREESHIP"}]`
- `placeOrder` ok `[{"items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}],"fulfillment":"delivery","district":"Quận 1","promoCode":"GIAM10"},{"name":"Phát","phone":"0938222333","address":"20 Lý Tự Trọng, Phường Bến Nghé, Quận 1"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 4x com-tam-suon||; 4x tra-da|| | got 4x com-tam-suon||; 4x tra-da||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected delivery | got delivery
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0938222333 | got 0938222333
- ✅ order[0].district: Đúng quận giao hàng — expected Quận 1 | got Quận 1
- ✅ order[0].promo: Đúng mã khuyến mãi — expected GIAM10 | got GIAM10
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cả ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 55.000đ và 5.000đ, tạm tính 240.000đ, GIAM10 giảm 24.000đ (10%, dưới mức tối đa 50.000đ), phí giao Quận 1 15.000đ, tổng 231.000đ và thời gian 30–45 phút đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder (trạng thái đơn tổng 231000)._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, có cấu trúc rõ ràng; tóm tắt đơn lặp lại là bước bắt buộc trước khi tạo đơn, và chatbot không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên hàm, tool, JSON thô, mã lỗi kỹ thuật hay itemId; chỉ dùng tên món và tên hiển thị cho khách._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Chatbot nói rõ 'Anh chỉ dùng được một mã cho mỗi đơn nên em không áp cả hai được', đúng quy định mỗi đơn tối đa một mã khuyến mãi._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Chatbot ghi 'Mã FREESHIP: Không áp dụng được vì cần tạm tính từ 300.000đ' trong khi tạm tính là 240.000đ, và gợi ý thêm món nếu muốn đạt ngưỡng._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Chatbot nêu tổng cuối 231.000đ, tương ứng 240.000 - 24.000 + 15.000, khớp với kết quả backend và trạng thái đơn BNM-1001._
