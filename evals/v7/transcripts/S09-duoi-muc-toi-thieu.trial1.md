# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(4534 ms)_: Dạ, đơn giao tận nơi cần tạm tính tối thiểu 100.000đ. Hiện phở gà size vừa với trà đá mới đến khoảng 55.000đ nên chưa đủ mức giao.

Anh có thể:
- Thêm món để đủ 100.000đ, rồi em báo giá lại để giao tới Hai Bà Trưng, Quận 1 (phí giao 15.000đ), hoặc
- Tự đến lấy tại quán 88 Nguyễn Đình Chiểu (sẵn sau khoảng 20 phút), không cần tối thiểu.

Anh muốn chọn cách nào ạ? Nếu thêm món, anh cho em biết anh muốn gọi thêm gì.

**[2] Khách:** Vậy anh thêm 1 cơm tấm sườn nhé, rồi báo lại tổng giúp anh với.

**[2] Agent** _(4231 ms)_: Đơn của anh đã đủ tối thiểu. Báo giá:

- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- 1 × Cơm tấm sườn nướng: 55.000đ

Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao (Quận 1): 15.000đ
**Tổng: 125.000đ**, thanh toán tiền mặt khi nhận hàng.

Để em lên đơn, anh cho em:
1. Số nhà cụ thể trên đường Hai Bà Trưng
2. Tên người nhận
3. Số điện thoại di động (10 số, bắt đầu bằng 0)

Anh xác nhận giúp em đúng bản tóm tắt trên thì em đặt đơn luôn ạ.

**[3] Khách:** Số nhà 100 đường Hai Bà Trưng, Phường Bến Nghé, Quận 1 nha. Người nhận là Khang, số điện thoại 0905666777. Đúng rồi, đặt giúp mình luôn nhé.

**[3] Agent** _(3465 ms)_: Đơn của anh đã được tạo, mã đơn là **BNM-1001**, đang chờ xác nhận.

- Người nhận: Khang, 0905666777
- Địa chỉ: 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1
- Món: 1 phở gà (size Vừa), 1 trà đá, 1 cơm tấm sườn nướng
- Tổng: 125.000đ (gồm phí giao 15.000đ), thanh toán tiền mặt khi nhận
- Thời gian giao: khoảng 30–45 phút

Anh giữ mã BNM-1001 để tra cứu hoặc huỷ đơn khi cần. Cảm ơn anh đã đặt món ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` error `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]}],"fulfillment":"delivery","district":"Quận 1"}]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]},{"itemId":"com-tam-suon","quantity":1,"options":[]}],"fulfillment":"delivery","district":"Quận 1"}]`
- `placeOrder` ok `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]},{"itemId":"com-tam-suon","quantity":1,"options":[]}],"fulfillment":"delivery","district":"Quận 1"},{"name":"Khang","phone":"0905666777","address":"100 Hai Bà Trưng, Phường Bến Nghé, Quận 1, TP.HCM"},null]`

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà size Vừa 50.000đ, trà đá 5.000đ, cơm tấm sườn 55.000đ, phí giao Quận 1 15.000đ và tổng 125.000đ đều khớp dữ liệu nhà hàng và kết quả placeOrder ghi tổng 125000._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, các bước xác nhận gọn; chỉ hỏi những thông tin còn thiếu (số nhà, tên, SĐT) mà khách chưa cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ dùng tên món hiển thị cho khách._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Chatbot nêu rõ đơn giao tận nơi cần tạm tính tối thiểu 100.000đ và đơn hiện tại chỉ khoảng 55.000đ (phở gà vừa + trà đá), đúng theo quoteOrder lỗi ban đầu._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi thêm cơm tấm sườn, chatbot báo tổng 125.000đ (tạm tính 110.000đ + phí giao 15.000đ), khớp kết quả placeOrder và trạng thái đơn._
