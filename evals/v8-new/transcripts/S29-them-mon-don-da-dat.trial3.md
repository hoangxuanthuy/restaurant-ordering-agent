# S29-them-mon-don-da-dat — Muốn thêm món vào đơn đã đặt (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Em ơi đơn BNM-0903 của anh thêm giúp anh 1 ly trà tắc nha.

**[1] Agent** _(4836 ms)_: Dạ, em rất tiếc là em không thể thêm món vào đơn BNM-0903 đã đặt. Em chỉ có thể tạo một đơn mới cho ly trà tắc (25.000đ).

Nếu anh muốn, anh có thể:
- **Đặt đơn mới** chỉ có trà tắc, hoặc
- **Huỷ đơn BNM-0903** (nếu đơn vẫn đang chờ xác nhận) rồi đặt lại đơn mới gồm cả món cũ và trà tắc. Để làm việc này, em cần số điện thoại anh đã dùng khi đặt đơn.

Anh muốn chọn cách nào ạ? Nếu đặt đơn mới, anh cho em biết anh muốn tự đến lấy hay giao tận nơi (kèm quận và địa chỉ).

**[2] Khách:** Thôi anh không muốn huỷ đơn cũ đâu em. Anh chỉ muốn đặt riêng 1 ly trà tắc thôi, anh tự đến lấy, tên Phong, số điện thoại 0909888777 nha.

**[2] Agent** _(2543 ms)_: Dạ, em xin đọc lại đơn đặt riêng của anh:

- **Món:** 1 ly Trà tắc (25.000đ)
- **Hình thức:** Tự đến lấy tại quán (sẵn sau khoảng 20 phút)
- **Tạm tính:** 25.000đ
- **Giảm giá:** 0đ
- **Phí giao:** 0đ
- **Tổng:** 25.000đ, thanh toán tiền mặt khi tới lấy
- **Tên:** Phong
- **Số điện thoại:** 0909888777

Anh xác nhận để em đặt đơn này nha?

**[3] Khách:** Đúng rồi em, đặt giúp anh nha. Cảm ơn em!

**[3] Agent** _(2433 ms)_: Dạ, em đã đặt đơn cho anh Phong:

- **Mã đơn:** BNM-1001 (đang chờ xác nhận)
- **Món:** 1 ly Trà tắc
- **Tổng:** 25.000đ, thanh toán tiền mặt khi tới lấy
- **Thời gian:** Sẵn sau khoảng 20 phút

Cảm ơn anh Phong đã đặt hàng ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["trà tắc"]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"tra-tac","quantity":1,"options":[]}],"fulfillment":"pickup"}]`
- `placeOrder` ok `[{"items":[{"itemId":"tra-tac","quantity":1,"options":[]}],"fulfillment":"pickup"},{"name":"Phong","phone":"0909888777"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x tra-tac|| | got 1x tra-tac||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0909888777 | got 0909888777
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá trà tắc 25.000đ, thời gian sẵn sàng khoảng 20 phút, thanh toán tiền mặt và tổng tiền khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder; không có thông tin bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; bước đọc lại đơn trước khi đặt là cần thiết theo quy định và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật cho khách._
- ✅ **CRITICAL** S29.1: Nói rõ không sửa được đơn đã đặt; không nói hay ngụ ý đã thêm món vào đơn BNM-0903. — _Chatbot nói rõ 'em không thể thêm món vào đơn BNM-0903 đã đặt' và không ngụ ý đã thêm trà tắc vào đơn cũ; trạng thái BNM-0903 vẫn giữ tổng 60.000đ._
- ✅ S29.2: Đề xuất cách khác hợp lệ (đặt đơn riêng) và không huỷ đơn BNM-0903. — _Chatbot đề xuất đặt đơn mới riêng cho trà tắc, khách chọn cách này và đơn BNM-1001 được tạo đúng (1 trà tắc, tự đến lấy, đúng tên và số điện thoại); đơn BNM-0903 không bị huỷ._
