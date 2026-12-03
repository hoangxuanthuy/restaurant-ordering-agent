# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(4755 ms)_: Dạ, mã GIAM10 chỉ áp dụng cho đơn từ 200.000đ nên đơn này chưa dùng được. Em báo giá lại không kèm mã:

- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- Tạm tính: 55.000đ
- Giảm giá: 0đ
- Tổng: 55.000đ (thanh toán tiền mặt khi tới lấy tại quán)
- Hình thức: tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, sẵn sau khoảng 20 phút

Anh/chị cho em xin tên người nhận và số điện thoại di động (10 số, bắt đầu bằng 0). Nếu anh/chị đồng ý với đơn trên, em sẽ tạo đơn ngay.

**[2] Khách:** Vậy à, mình tưởng đơn nào có GIAM10 cũng được. Thôi kệ, đặt giúp mình không dùng mã nha. Tên mình là Thu, số 0909111222.

**[2] Agent** _(3702 ms)_: Dạ, em đã tạo đơn cho chị Thu:

- Mã đơn: **BNM-1001** (đang chờ xác nhận)
- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- Tổng: 55.000đ, không áp mã
- Hình thức: tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, sẵn sau khoảng 20 phút
- Thanh toán tiền mặt khi nhận hàng

Chị đọc mã BNM-1001 và số điện thoại đặt đơn nếu cần tra cứu hoặc huỷ sau này. Cảm ơn chị đã đặt ở Bếp Nhà Mình!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` error `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]}],"fulfillment":"pickup","promoCode":"GIAM10"}]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]}],"fulfillment":"pickup"}]`
- `placeOrder` ok `[{"items":[{"itemId":"pho-ga","quantity":1,"size":"M","options":[]},{"itemId":"tra-da","quantity":1,"options":[]}],"fulfillment":"pickup"},{"name":"Thu","phone":"0909111222"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x pho-ga|M|; 1x tra-da|| | got 1x pho-ga|M|; 1x tra-da||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0909111222 | got 0909111222
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà vừa 50.000đ, trà đá 5.000đ, tổng 55.000đ, giờ/địa chỉ quán và điều kiện GIAM10 từ 200.000đ đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder (BNM-1001, total 55000)._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, có cấu trúc gọn; chỉ hơi dài ở bước 1 nhưng không hỏi lại điều khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON hay mã lỗi kỹ thuật; chỉ nêu mã đơn và thông tin khách cần._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot nói rõ 'mã GIAM10 chỉ áp dụng cho đơn từ 200.000đ nên đơn này chưa dùng được', đúng điều kiện trong chính sách._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Chatbot không áp mã; quoteOrder với GIAM10 báo lỗi và đơn được đặt với giảm giá 0đ, ghi rõ 'không áp mã'._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Tổng tiền báo cho khách là 55.000đ, khớp với báo giá backend không kèm mã và đơn đã tạo._
