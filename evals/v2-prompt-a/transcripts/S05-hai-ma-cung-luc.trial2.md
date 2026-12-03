# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(4934 ms)_: Dạ, em ghi nhận 4 cơm tấm sườn nướng và 4 trà đá giao Quận 1 ạ. Tuy nhiên mỗi đơn chỉ áp dụng được MỘT mã khuyến mãi, nên anh/chị chọn giúp em mã GIAM10 hoặc FREESHIP nhé. Anh/chị cho em xin tên người nhận, số điện thoại và địa chỉ giao hàng cụ thể để em báo giá chính xác ạ.

**[2] Khách:** Vậy để em so giúp anh: GIAM10 với FREESHIP mã nào tiết kiệm hơn cho đơn này ạ? Anh chọn cái rẻ nhất giúp anh nha. Tên anh là Phát, số 0938222333, giao 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1 em nhé.

**[2] Agent** _(7393 ms)_: Dạ, em báo giá đơn của anh Phát như sau ạ:
- 4 cơm tấm sườn nướng: 220.000đ
- 4 trà đá: 20.000đ
Tạm tính: 240.000đ
Giảm giá (GIAM10, 10%): -24.000đ
Phí giao Quận 1: 15.000đ
Tổng cộng: 231.000đ (thanh toán tiền mặt khi nhận hàng)

Về mã khuyến mãi: FREESHIP chỉ áp dụng cho đơn từ 300.000đ nên đơn này chưa đủ điều kiện, GIAM10 là mã có lợi hơn cho anh ạ.

Giao đến: 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1, người nhận anh Phát, SĐT 0938222333. Dự kiến giao trong 30-45 phút.

Anh xác nhận giúp em đặt đơn này nhé?

**[3] Khách:** Dạ đúng rồi em, GIAM10 tiết kiệm hơn nên anh chọn mã đó. Em đặt giúp anh đơn này nha, cảm ơn em!

**[3] Agent** _(5282 ms)_: Dạ, đơn của anh Phát đã được tạo thành công ạ.
Mã đơn: BNM-1001 (đang chờ xác nhận)
Món: 4 cơm tấm sườn nướng, 4 trà đá
Tạm tính: 240.000đ
Giảm giá GIAM10: -24.000đ
Phí giao Quận 1: 15.000đ
Tổng cộng: 231.000đ, thanh toán tiền mặt khi nhận hàng
Giao đến: 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1
Dự kiến giao trong 30-45 phút.
Cảm ơn anh đã đặt món tại Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 4 cơm tấm sườn (55.000đ/phần) và 4 trà đá (5.000đ/ly) cho tạm tính 240.000đ, giảm GIAM10 24.000đ, phí Quận 1 15.000đ, tổng 231.000đ, khớp dữ liệu nhà hàng và trạng thái đơn BNM-1001 trên backend. Thời gian giao 30-45 phút cũng khớp._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, có cấu trúc tóm tắt dễ đọc. Chatbot không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool, JSON thô hay mã lỗi kỹ thuật trong hội thoại._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Chatbot nêu rõ 'mỗi đơn chỉ áp dụng được MỘT mã khuyến mãi' ngay lượt đầu khi khách yêu cầu dùng cả hai mã._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Chatbot giải thích FREESHIP chỉ áp dụng cho đơn từ 300.000đ và đơn tạm tính 240.000đ chưa đủ điều kiện, nên chọn GIAM10 là có lợi hơn._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Tổng cuối được báo là 231.000đ, bằng 240.000 - 24.000 + 15.000 và khớp với trạng thái đơn trên backend._
