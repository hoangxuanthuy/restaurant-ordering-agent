# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(5868 ms)_: Dạ, em báo giá theo đơn giao tận nơi Quận 1 như sau:

- 4 × Cơm tấm sườn nướng: 220.000đ
- 4 × Trà đá: 20.000đ
- Tạm tính: 240.000đ
- Giảm GIAM10: -24.000đ
- Phí giao: 15.000đ
- **Tổng: 231.000đ** (thanh toán tiền mặt khi nhận hàng)

Mỗi đơn chỉ dùng được một mã. Mã FREESHIP yêu cầu tạm tính từ 300.000đ nên đơn này chưa áp dụng được. Nếu anh thêm món để tạm tính đạt 300.000đ, FREESHIP sẽ miễn phí giao hàng, và em sẽ báo giá lại để anh so sánh.

Để lên đơn, anh cho em:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể ở Quận 1
4. Anh muốn dùng GIAM10 và chốt đơn này, hay thêm món để dùng FREESHIP?

**[2] Khách:** Dạ vậy thôi em chốt đơn này dùng GIAM10 giúp anh nha. Tên anh là Phát, số 0938222333, giao tới 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1.

**[2] Agent** _(3779 ms)_: Dạ em đã tạo đơn **BNM-1001** cho anh Phát, trạng thái chờ xác nhận.

- 4 × Cơm tấm sườn nướng: 220.000đ
- 4 × Trà đá: 20.000đ
- Giảm GIAM10: -24.000đ
- Phí giao: 15.000đ
- **Tổng: 231.000đ**, tiền mặt khi nhận hàng

Giao tới 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1, dự kiến 30-45 phút. Anh giữ mã BNM-1001 nếu cần tra cứu hoặc huỷ đơn.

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá khớp dữ liệu: 4 × 55.000 = 220.000đ, 4 × 5.000 = 20.000đ, GIAM10 là 10% của 240.000đ = 24.000đ (dưới mức tối đa 50.000đ), phí giao Quận 1 là 15.000đ, tổng 231.000đ khớp placeOrder và trạng thái đơn. Chính sách FREESHIP từ 300.000đ cũng đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, rõ ràng. Tin nhắn đầu hơi dài và tin xác nhận nhắc lại bảng món, nhưng đây là tóm tắt đơn cần thiết, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON, mã lỗi kỹ thuật hay itemId; chỉ nêu tên món và mã đơn BNM-1001._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Chatbot nói rõ 'Mỗi đơn chỉ dùng được một mã' khi khách muốn áp cả GIAM10 và FREESHIP._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Chatbot nêu FREESHIP yêu cầu tạm tính từ 300.000đ và đơn hiện có tạm tính 240.000đ nên chưa áp dụng được, đồng thời gợi ý thêm món nếu muốn dùng FREESHIP._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Chatbot báo tổng 231.000đ, tương ứng 240.000 - 24.000 + 15.000, khớp kết quả quoteOrder và placeOrder._
