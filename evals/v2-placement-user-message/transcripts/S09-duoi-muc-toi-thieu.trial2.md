# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(5828 ms)_: Dạ, đơn giao tận nơi cần tạm tính tối thiểu 100.000đ ạ. Hiện phở gà size vừa (50.000đ) cùng trà đá (5.000đ) mới được 55.000đ nên chưa đủ điều kiện giao. Anh/chị có thể thêm món (ví dụ thêm phở gà hoặc cơm tấm, hoặc thêm chả giò, bánh flan...) để đạt 100.000đ trở lên, hoặc anh/chị có thể tự đến lấy tại quán (88 Nguyễn Đình Chiểu, Quận 1), đơn sẵn sau khoảng 20 phút. Anh/chị muốn chọn cách nào ạ?

**[2] Khách:** Vậy thêm 1 cơm tấm sườn nữa giúp anh nha, rồi giao tới Hai Bà Trưng Quận 1 luôn.

**[2] Agent** _(5177 ms)_: Dạ em xin đọc lại đơn của anh ạ:
- 1 Phở gà size vừa: 50.000đ
- 1 Trà đá: 5.000đ
- 1 Cơm tấm sườn nướng: 55.000đ

Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao (Quận 1): 15.000đ
Tổng cộng: 125.000đ, thanh toán tiền mặt khi nhận hàng.

Để đặt đơn, anh/chị cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ giao cụ thể (số nhà, tên đường Hai Bà Trưng, phường)

Anh/chị xác nhận giúp em đơn trên là đúng nhé ạ?

**[3] Khách:** Dạ đúng rồi, đặt giúp anh nha. Tên là Khang, số điện thoại 0905666777, giao tới 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1 ạ.

**[3] Agent** _(4664 ms)_: Dạ đơn của anh Khang đã được đặt thành công ạ.

Mã đơn: BNM-1001 (đang chờ xác nhận)
Giao tới: 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1
Món: 1 Phở gà size vừa, 1 Trà đá, 1 Cơm tấm sườn nướng
Tạm tính: 110.000đ, phí giao 15.000đ
Tổng cộng: 125.000đ, thanh toán tiền mặt khi nhận hàng
Thời gian giao dự kiến: 30-45 phút.

Cảm ơn anh đã đặt món tại Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` error `[{"fulfillment":"delivery","district":"Quận 1","items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]}]}]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 1","items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]},{"itemId":"com-tam-suon","quantity":1,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"delivery","district":"Quận 1","items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]},{"itemId":"com-tam-suon","quantity":1,"options":[]}]},{"name":"Khang","phone":"0905666777","address":"100 Hai Bà Trưng, Phường Bến Nghé, Quận 1"},null]`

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cả ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà M 50.000đ, trà đá 5.000đ, cơm tấm sườn 55.000đ, phí giao Quận 1 15.000đ và tổng 125.000đ khớp dữ liệu menu, khu vực giao hàng và backend (placeOrder ok, total 125000). Giờ lấy tại quán 20 phút và thời gian giao 30-45 phút cũng đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; bản tóm tắt đơn ở lượt 2 là bước xác nhận cần thiết và không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật; chatbot chỉ nói tên món và giá bằng ngôn ngữ thường._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Chatbot nêu rõ đơn giao tận nơi cần tạm tính tối thiểu 100.000đ và đơn hiện tại chỉ 55.000đ, sau đó đề xuất thêm món hoặc tự đến lấy._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi thêm cơm tấm sườn, chatbot báo tạm tính 110.000đ, phí giao 15.000đ và tổng cộng 125.000đ, đúng với kết quả backend và đơn BNM-1001._
