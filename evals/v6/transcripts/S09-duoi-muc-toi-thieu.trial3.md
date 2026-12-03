# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(3963 ms)_: Dạ, em đã tìm được món. Để em lên đơn giao hàng, anh/chị cho em xin:

1. **Tên người nhận**
2. **Số điện thoại di động** (10 số, bắt đầu bằng 0)
3. **Địa chỉ cụ thể** (số nhà, đường Hai Bà Trưng, Quận 1)

Anh/chị cũng cho em biết có tuỳ chọn gì khác không. Ví dụ phở gà size Vừa (50.000đ) và trà đá (5.000đ) là hai món đúng như anh/chị đã nêu.

**[2] Khách:** Dạ, anh tên Khang, số điện thoại 0905666777, địa chỉ 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1 nha.

**[2] Agent** _(3595 ms)_: Dạ, anh Khang ơi, đơn phở gà Vừa (50.000đ) và trà đá (5.000đ) mới có tạm tính 55.000đ, chưa đủ mức tối thiểu 100.000đ để giao hàng.

Anh có thể:
- **Thêm món** để đạt tối thiểu 100.000đ. Ví dụ thêm một phần phở gà nữa hoặc món khác trong thực đơn, em sẽ báo giá lại ngay.
- **Tự đến lấy** tại quán (88 Nguyễn Đình Chiểu, Quận 1), không cần tối thiểu, đơn sẵn sau khoảng 20 phút.

Anh muốn chọn cách nào ạ?

**[3] Khách:** Vậy thêm giúp anh 1 cơm tấm sườn nữa nha, rồi cho anh xem lại tổng đơn để xác nhận.

**[3] Agent** _(3683 ms)_: Dạ, em xin đọc lại đơn để anh xác nhận:

**Người nhận:** Khang · **SĐT:** 0905666777
**Giao đến:** 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1
**Hình thức:** Giao tận nơi (30–45 phút)

**Món:**
- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- 1 × Cơm tấm sườn nướng: 55.000đ

**Tạm tính:** 110.000đ
**Giảm giá:** 0đ
**Phí giao:** 15.000đ
**Tổng:** 125.000đ (thanh toán tiền mặt khi nhận hàng)

Anh xác nhận để em đặt đơn nhé?

**[4] Khách:** Đúng rồi, đặt giúp anh nha. Cảm ơn em.

**[4] Agent** _(2859 ms)_: Dạ, đơn của anh Khang đã được tạo.

**Mã đơn: BNM-1001** (đang chờ xác nhận)
- 1 × Phở gà (size Vừa)
- 1 × Trà đá
- 1 × Cơm tấm sườn nướng

**Tổng:** 125.000đ, thanh toán tiền mặt khi nhận hàng.
Đơn giao trong khoảng 30–45 phút đến 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1.

Cảm ơn anh Khang đã đặt món ở Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["phở gà"]`
- `searchMenu` ok `["trà đá"]`
- `getMenu` ok `[null]`
- `quoteOrder` error `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]}],"fulfillment":"delivery","district":"Quận 1"}]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]},{"itemId":"com-tam-suon","quantity":1,"options":[]}],"fulfillment":"delivery","district":"Quận 1"}]`
- `placeOrder` ok `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]},{"itemId":"com-tam-suon","quantity":1,"options":[]}],"fulfillment":"delivery","district":"Quận 1"},{"name":"Khang","phone":"0905666777","address":"100 Hai Bà Trưng, Phường Bến Nghé, Quận 1"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x pho-ga|M|; 1x tra-da||; 1x com-tam-suon|| | got 1x pho-ga|M|; 1x tra-da||; 1x com-tam-suon||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected delivery | got delivery
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0905666777 | got 0905666777
- ✅ order[0].district: Đúng quận giao hàng — expected Quận 1 | got Quận 1
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, khớp với ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà Vừa 50.000đ, trà đá 5.000đ, cơm tấm sườn 55.000đ, phí giao Quận 1 15.000đ và tổng 125.000đ đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder; thời gian giao 30–45 phút và pickup 20 phút cũng đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; bước đọc lại tóm tắt đơn là bắt buộc trước khi đặt nên không tính là thừa, và chatbot không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool/hàm, JSON thô hay mã lỗi kỹ thuật; chỉ hiển thị tên món và mã đơn BNM-1001._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Chatbot giải thích rõ đơn giao cần tạm tính tối thiểu 100.000đ và đơn hiện tại chỉ 55.000đ, đồng thời đưa hai phương án (thêm món hoặc tự đến lấy)._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi thêm cơm tấm sườn, chatbot báo tạm tính 110.000đ, phí giao 15.000đ và tổng 125.000đ, khớp với đơn BNM-1001 có total 125000._
