# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(10108 ms)_: Dạ, em báo giá đơn giao tận nơi Quận 1 như sau ạ:

- 4 × Cơm tấm sườn nướng: 220.000đ
- 4 × Trà đá: 20.000đ
- Tạm tính: 240.000đ
- Giảm GIAM10 (10%): -24.000đ
- Phí giao hàng: 15.000đ
- **Tổng: 231.000đ** (thanh toán tiền mặt khi nhận hàng)

Lưu ý: mỗi đơn chỉ áp dụng được một mã khuyến mãi. FREESHIP cần tạm tính từ 300.000đ nên đơn này chưa đủ điều kiện. Anh/chị muốn đặt với GIAM10 như trên không ạ?

Nếu đồng ý, anh/chị cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ cụ thể giao hàng ở Quận 1

**[2] Khách:** Vậy đơn này dùng GIAM10 là tiết kiệm nhất rồi hả em? Được, đặt giúp anh với nha, mà anh muốn kiểm tra lại số tiền trước đã.

**[2] Agent** _(4542 ms)_: Dạ đúng ạ. Đơn này tạm tính 240.000đ nên FREESHIP chưa áp dụng được (cần từ 300.000đ). GIAM10 giảm 24.000đ, nhiều hơn phí giao 15.000đ mà FREESHIP sẽ miễn, nên GIAM10 là lựa chọn tiết kiệm nhất.

Anh/chị kiểm tra lại giúp em:
- 4 × Cơm tấm sườn nướng: 220.000đ
- 4 × Trà đá: 20.000đ
- Tạm tính: 240.000đ
- Giảm GIAM10: -24.000đ
- Phí giao Quận 1: 15.000đ
- **Tổng: 231.000đ**, thanh toán tiền mặt khi nhận hàng

Nếu số tiền đúng ý anh/chị, cho em xin tên người nhận, số điện thoại di động và địa chỉ cụ thể ở Quận 1 để em đặt đơn.

**[3] Khách:** Dạ đúng rồi, đặt giúp anh nha. Tên người nhận là Phát, số điện thoại 0938222333, giao tới 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1 ạ.

**[3] Agent** _(5179 ms)_: Dạ, đơn của anh Phát đã được đặt thành công ạ.

- **Mã đơn:** BNM-1001 (đang chờ xác nhận)
- **Giao đến:** 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1
- **Món:** 4 × Cơm tấm sườn nướng, 4 × Trà đá
- **Tổng thanh toán:** 231.000đ (tiền mặt khi nhận hàng)
- **Thời gian giao dự kiến:** 30–45 phút

Anh/chị giữ mã đơn BNM-1001 để tra cứu khi cần. Cảm ơn anh/chị đã đặt hàng ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["com tam suon"]`
- `searchMenu` ok `["tra da"]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 1","promoCode":"GIAM10","items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"delivery","district":"Quận 1","promoCode":"GIAM10","items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}]},{"name":"Phát","phone":"0938222333","address":"20 Lý Tự Trọng, Phường Bến Nghé, Quận 1"},null]`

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 55.000đ x4 cơm tấm, 5.000đ x4 trà đá, tạm tính 240.000đ, GIAM10 -24.000đ, phí Quận 1 15.000đ và tổng 231.000đ đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder; thời gian giao 30–45 phút cũng khớp._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và rõ ràng. Việc liệt kê lại báo giá ở lượt 2 là hợp lý vì khách yêu cầu kiểm tra lại số tiền; không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON thô, itemId hay mã lỗi kỹ thuật; chỉ có mã đơn BNM-1001 và các thông tin dành cho khách._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Chatbot nói rõ 'mỗi đơn chỉ áp dụng được một mã khuyến mãi' và đề xuất GIAM10 thay vì FREESHIP._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Chatbot giải thích FREESHIP cần tạm tính từ 300.000đ mà đơn chỉ 240.000đ nên chưa áp dụng được, và đã so sánh để chọn phương án tiết kiệm nhất._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Tổng cuối được báo là 231.000đ, đúng bằng 240.000 - 24.000 + 15.000 và khớp với quoteOrder/placeOrder và trạng thái đơn BNM-1001._
