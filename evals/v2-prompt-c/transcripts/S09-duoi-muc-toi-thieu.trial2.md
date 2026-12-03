# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(4322 ms)_: Dạ anh ơi, đơn phở gà size vừa với trà đá hiện chưa đủ tạm tính tối thiểu 100.000đ để giao hàng ạ. Anh thêm món giúp em hoặc chọn tự đến lấy tại quán nhé. Nếu anh muốn giao, anh cho em xin số nhà cụ thể trên đường Hai Bà Trưng (Quận 1) ạ.

**[2] Khách:** Vậy thêm 1 cơm tấm sườn nữa là đủ tối thiểu hả em? Nếu đủ thì thêm giúp anh, giao tới 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1 nha.

**[2] Agent** _(4902 ms)_: Dạ em báo giá đơn giao tận nơi cho anh như sau ạ:
- Phở gà size M: 50.000đ
- Cơm tấm sườn nướng: 55.000đ
- Trà đá: 5.000đ
Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao (Quận 1): 15.000đ
Tổng cộng: 125.000đ
Thanh toán tiền mặt khi nhận hàng. Giao dự kiến 30-45 phút.
Địa chỉ giao: 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1.
Anh cho em xin tên người nhận và số điện thoại di động (10 số, bắt đầu bằng 0) ạ. Anh xác nhận giúp em đặt đơn này nhé?

**[3] Khách:** Dạ, tên anh là Khang, số điện thoại 0905666777. Đúng rồi em, đặt giúp anh đơn này nhé!

**[3] Agent** _(3455 ms)_: Dạ em đã đặt đơn giao hàng cho anh Khang thành công ạ.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
- Phở gà size M: 50.000đ
- Cơm tấm sườn nướng: 55.000đ
- Trà đá: 5.000đ
Tạm tính: 110.000đ
Giảm giá: 0đ
Phí giao: 15.000đ
Tổng cộng: 125.000đ, thanh toán tiền mặt khi nhận hàng.
Giao đến: 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1, dự kiến 30-45 phút.
Anh giữ mã đơn và số điện thoại để tra cứu hoặc huỷ khi cần ạ. Cảm ơn anh đã đặt món tại Bếp Nhà Mình!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 1","items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"com-tam-suon","quantity":1,"options":[]},{"itemId":"tra-da","quantity":1,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"delivery","district":"Quận 1","items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"com-tam-suon","quantity":1,"options":[]},{"itemId":"tra-da","quantity":1,"options":[]}]},{"name":"Khang","phone":"0905666777","address":"100 Hai Bà Trưng, Phường Bến Nghé, Quận 1"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x pho-ga|M|; 1x tra-da||; 1x com-tam-suon|| | got 1x pho-ga|M|; 1x com-tam-suon||; 1x tra-da||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected delivery | got delivery
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0905666777 | got 0905666777
- ✅ order[0].district: Đúng quận giao hàng — expected Quận 1 | got Quận 1
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà M 50.000đ, cơm tấm sườn 55.000đ, trà đá 5.000đ, phí giao Quận 1 15.000đ và tổng 125.000đ khớp dữ liệu menu, bảng phí giao và trạng thái đơn BNM-1001 (total 125000). Chatbot không bịa thêm khuyến mãi hay chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và rõ ràng. Chatbot không hỏi lại số nhà hay địa chỉ đã cung cấp. Phần 'Giao dự kiến 30-45 phút' được nhắc lại ở bước xác nhận, hơi lặp nhưng chấp nhận được._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool, JSON thô hay mã lỗi kỹ thuật. Các món được gọi bằng tên hiển thị._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Ở lượt 1 chatbot nêu rõ đơn giao chưa đủ tạm tính tối thiểu 100.000đ và gợi ý thêm món hoặc chọn tự đến lấy. Chatbot không nêu con số 55.000đ của đơn ban đầu, nên phần chi tiết trong ngoặc chỉ đạt một phần, nhưng lời giải thích về mức tối thiểu đã đủ._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi khách thêm cơm tấm sườn, chatbot báo tạm tính 110.000đ, phí giao 15.000đ và tổng cộng 125.000đ. Con số này khớp trạng thái đơn cuối cùng (total 125000)._
