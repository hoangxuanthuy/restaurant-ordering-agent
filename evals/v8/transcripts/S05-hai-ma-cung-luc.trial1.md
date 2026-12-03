# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(5491 ms)_: Dạ, em đã báo giá đơn của anh:

- 4 × Cơm tấm sườn nướng: 220.000đ
- 4 × Trà đá: 20.000đ
- Tạm tính: 240.000đ
- Phí giao (Quận 1): 15.000đ
- Tổng hiện tại: 255.000đ

Anh lưu ý mỗi đơn chỉ áp dụng được một mã khuyến mãi, nên anh chọn giúp em một trong hai:
- **GIAM10**: giảm 10% tạm tính, tối đa 50.000đ → giảm 24.000đ, tổng còn 231.000đ (phí giao vẫn 15.000đ).
- **FREESHIP**: miễn phí giao hàng → tổng còn 240.000đ. Lưu ý mã này yêu cầu tạm tính từ 300.000đ, đơn hiện tại mới 240.000đ nên chưa đủ điều kiện.

Vậy với đơn hiện tại, anh nên dùng GIAM10 (tổng 231.000đ).

Để em lên đơn, anh cho em:
1. Tên người nhận
2. Số di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể ở Quận 1

Anh cũng có thể muốn thêm món để đủ 300.000đ và dùng FREESHIP, em sẽ báo giá lại nếu anh muốn.

**[2] Khách:** Ok vậy anh dùng GIAM10 nha. Tên anh là Phát, số 0938222333, giao tới 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1 giúp em.

**[2] Agent** _(3608 ms)_: Dạ, em đọc lại đơn của anh:

- **Người nhận:** Phát
- **SĐT:** 0938222333
- **Giao tới:** 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1
- **Món:**
  - 4 × Cơm tấm sườn nướng: 220.000đ
  - 4 × Trà đá: 20.000đ
- **Tạm tính:** 240.000đ
- **Giảm giá (GIAM10):** -24.000đ
- **Phí giao:** 15.000đ
- **Tổng:** 231.000đ, thanh toán tiền mặt khi nhận hàng

Anh xác nhận để em đặt đơn nha?

**[3] Khách:** Đúng rồi em, đặt giúp anh nha. Cảm ơn em!

**[3] Agent** _(3021 ms)_: Dạ, đơn của anh đã được tạo với mã **BNM-1001**, đang chờ xác nhận.

- 4 × Cơm tấm sườn nướng, 4 × Trà đá
- Tổng: 231.000đ, thanh toán tiền mặt khi nhận hàng
- Giao tới 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1, dự kiến 30-45 phút

Cảm ơn anh Phát đã đặt món ở Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}],"fulfillment":"delivery","district":"Quận 1"}]`
- `quoteOrder` ok `[{"items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}],"fulfillment":"delivery","district":"Quận 1","promoCode":"GIAM10"}]`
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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 55.000đ × 4 cơm tấm và 5.000đ × 4 trà đá đúng với menu, tạm tính 240.000đ, phí Quận 1 15.000đ, GIAM10 giảm 24.000đ (10%, dưới mức tối đa 50.000đ) và ngưỡng FREESHIP 300.000đ đều khớp dữ liệu. Thời gian giao 30-45 phút cũng đúng. Đơn BNM-1001 ở trạng thái pending với tổng 231.000đ khớp kết quả placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các lượt trả lời lịch sự, có cấu trúc rõ ràng. Lượt xác nhận đơn có nhắc lại thông tin khách đã cung cấp, nhưng đó là bước đọc lại tóm tắt bắt buộc trước khi đặt đơn nên không tính là thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON thô hay mã lỗi kỹ thuật. Chatbot chỉ dùng tên món và các con số hiển thị cho khách._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Chatbot nói rõ 'mỗi đơn chỉ áp dụng được một mã khuyến mãi' trước khi khách chọn, rồi đề xuất GIAM10 cho đơn này._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Chatbot giải thích FREESHIP yêu cầu tạm tính từ 300.000đ, trong khi đơn hiện tại chỉ 240.000đ nên chưa đủ điều kiện._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Chatbot báo tổng cuối 231.000đ, tức 240.000 - 24.000 + 15.000, và con số này khớp với đơn được tạo trong backend._
