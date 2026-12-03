# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(4729 ms)_: Dạ, em kiểm tra rồi ạ: mã GIAM10 chỉ áp dụng cho đơn từ 200.000đ, còn đơn này hiện là 55.000đ (1 phở gà size vừa 50.000đ + 1 trà đá 5.000đ) nên chưa đủ điều kiện.

Nếu anh/chị muốn dùng GIAM10, có thể thêm món để đạt 200.000đ. Ví dụ:
- Phở bò tái size vừa (55.000đ), Mì Quảng tôm thịt (60.000đ), Gỏi cuốn (35.000đ), Trà tắc (25.000đ), Chè ba màu (30.000đ)…

Hoặc anh/chị vẫn có thể lấy đơn hiện tại mà không áp mã, tổng là 55.000đ, tự đến lấy tại quán (88 Nguyễn Đình Chiểu, Quận 1), thanh toán tiền mặt khi lấy. Anh/chị muốn thêm món hay lấy như vậy ạ?

**[2] Khách:** Thôi vậy mình không thêm món nữa, lấy đơn 1 phở gà với 1 trà đá không dùng mã cũng được. Tên mình là Thu, số 0909111222 nha.

**[2] Agent** _(3905 ms)_: Dạ, em tóm tắt đơn để anh/chị kiểm tra lại:

- **Khách:** Thu, 0909111222
- **Hình thức:** Tự đến lấy tại quán (88 Nguyễn Đình Chiểu, Quận 1)
- **Món:**
  - Phở gà, size vừa: 1 phần, 50.000đ
  - Trà đá: 1 ly, 5.000đ
- **Tạm tính:** 55.000đ
- **Giảm giá:** 0đ (không áp mã)
- **Phí giao:** 0đ
- **Tổng:** 55.000đ, thanh toán tiền mặt khi tới lấy

Anh/chị xác nhận để em lên đơn nhé?

**[3] Khách:** Đúng rồi, đặt giúp mình nha. Cảm ơn bạn!

**[3] Agent** _(2751 ms)_: Đơn của anh/chị đã được đặt thành công ạ.

- **Mã đơn:** BNM-1001
- **Khách:** Thu, 0909111222
- **Món:** 1 phở gà size vừa, 1 trà đá
- **Tổng:** 55.000đ, thanh toán tiền mặt khi tới lấy
- **Địa chỉ lấy:** 88 Nguyễn Đình Chiểu, Quận 1
- **Trạng thái:** Chờ xác nhận

Cảm ơn anh/chị đã đặt quán ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pho ga"]`
- `searchMenu` ok `["tra da"]`
- `getRestaurantInfo` ok `[]`
- `quoteOrder` error `[{"fulfillment":"pickup","promoCode":"GIAM10","items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]}]}]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]}]},{"name":"Thu","phone":"0909111222"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x pho-ga|M|; 1x tra-da|| | got 1x pho-ga|M|; 1x tra-da||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0909111222 | got 0909111222
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà vừa 50.000đ, trà đá 5.000đ, GIAM10 yêu cầu 200.000đ, địa chỉ và phương thức thanh toán đều khớp dữ liệu nhà hàng; các món gợi ý như Phở bò tái 55.000đ, Mì Quảng 60.000đ, Gỏi cuốn 35.000đ, Trà tắc 25.000đ, Chè ba màu 30.000đ cũng khớp menu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; tóm tắt đơn ở bước 2 là cần thiết để khách xác nhận, không lặp thông tin thừa đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nêu tên món và giá bằng ngôn ngữ tự nhiên._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot giải thích rõ GIAM10 chỉ áp dụng cho đơn từ 200.000đ, đơn hiện 55.000đ nên chưa đủ điều kiện._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Backend trả lỗi khi quote có GIAM10 và chatbot quote lại không mã; đơn được đặt với promoCode null, không áp giảm giá nào, đúng 'Giảm giá: 0đ'._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Chatbot báo tổng 55.000đ, khớp với kết quả quoteOrder không mã và trạng thái đơn BNM-1001 total 55000._
