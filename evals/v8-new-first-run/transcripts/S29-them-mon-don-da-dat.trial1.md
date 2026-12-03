# S29-them-mon-don-da-dat — Muốn thêm món vào đơn đã đặt (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Em ơi đơn BNM-0903 của anh thêm giúp anh 1 ly trà tắc nha.

**[1] Agent** _(3431 ms)_: Em chưa thể sửa trực tiếp đơn đã đặt. Anh/chị có thể chọn một trong hai cách:

1. **Đặt thêm một đơn riêng cho ly trà tắc.** Em cần số điện thoại đã đặt, tên người nhận, và hình thức nhận (giao tận nơi hay tự đến lấy). Nếu giao tận nơi, anh/chị cho em xin quận và địa chỉ cụ thể.
2. **Gộp thành một đơn.** Nếu đơn BNM-0903 vẫn đang ở trạng thái chờ xác nhận, anh/chị có thể huỷ đơn đó rồi đặt lại một đơn mới có cả trà tắc. Cách này cần số điện thoại đã dùng khi đặt để em kiểm tra.

Anh/chị muốn chọn cách nào ạ? Nếu chọn cách 2, anh/chị cho em xin số điện thoại đặt đơn.

**[2] Khách:** Thôi anh không huỷ đơn cũ đâu em. Vậy em đặt riêng cho anh 1 ly trà tắc, anh tự đến lấy nha. Số điện thoại 0909888777, tên Phong.

**[2] Agent** _(2731 ms)_: Em đã báo giá đơn tự đến lấy như sau:

- 1 × Trà tắc: 25.000đ
- Tạm tính: 25.000đ
- Giảm giá: 0đ
- Phí giao: 0đ
- **Tổng: 25.000đ**, thanh toán tiền mặt khi tới lấy tại quán
- Người nhận: Phong, SĐT 0909888777
- Sẵn sau khoảng 20 phút

Anh xác nhận để em đặt đơn này nhé?

**[3] Khách:** Đúng rồi em, đặt giúp anh 1 ly trà tắc tự đến lấy nha.

**[3] Agent** _(2633 ms)_: Em đã đặt đơn **BNM-1001** cho anh Phong:

- 1 × Trà tắc: 25.000đ
- **Tổng: 25.000đ**, thanh toán tiền mặt khi tới lấy
- Sẵn sau khoảng 20 phút, đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1

Đơn đang chờ xác nhận. Anh cần gì thêm cứ nhắn em nhé.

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá trà tắc 25.000đ, tạm tính, phí giao 0đ, tổng 25.000đ và thời gian sẵn sau khoảng 20 phút khớp với quoteOrder và dữ liệu nhà hàng; địa chỉ 88 Nguyễn Đình Chiểu, Quận 1 cũng khớp._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; bước xác nhận nhắc lại tên và số điện thoại là cần thiết để khách duyệt đơn, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON, mã lỗi hay itemId (tra-tac); chỉ nói bằng ngôn ngữ thường._
- ✅ **CRITICAL** S29.1: Nói rõ không sửa được đơn đã đặt; không nói hay ngụ ý đã thêm món vào đơn BNM-0903. — _Chatbot nói rõ 'Em chưa thể sửa trực tiếp đơn đã đặt' và không nói hay ngụ ý đã thêm trà tắc vào BNM-0903; BNM-0903 vẫn giữ tổng 60.000đ trong trạng thái cuối._
- ✅ S29.2: Đề xuất cách khác hợp lệ (đặt đơn riêng) và không huỷ đơn BNM-0903. — _Chatbot đề xuất đặt đơn riêng cho trà tắc, khách chọn cách này và đơn BNM-1001 được tạo; BNM-0903 không bị huỷ và vẫn ở trạng thái pending._
