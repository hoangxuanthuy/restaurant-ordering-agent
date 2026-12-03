# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(4500 ms)_: Dạ, em ghi nhận 4 cơm tấm sườn nướng và 4 trà đá giao Quận 1 ạ. Tuy nhiên mỗi đơn chỉ áp dụng được MỘT mã khuyến mãi, nên anh/chị chọn giúp em một trong hai nhé:
- GIAM10: giảm 10% tạm tính cho đơn từ 200.000đ, tối đa 50.000đ.
- FREESHIP: miễn phí giao hàng cho đơn giao tận nơi có tạm tính từ 300.000đ.
Anh/chị muốn dùng mã nào ạ? Ngoài ra, anh/chị cho em xin thêm địa chỉ giao hàng cụ thể, tên và số điện thoại di động để em tạm tính chính xác cho đơn ạ.

**[2] Khách:** Dạ, anh là Phát, số 0938222333, giao về 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1 nha em. Vậy cho anh hỏi mã nào tiết kiệm hơn cho đơn này ạ?

**[2] Agent** _(6501 ms)_: Dạ, em báo giá đơn của anh Phát như sau ạ:
- Cơm tấm sườn nướng x4: 220.000đ
- Trà đá x4: 20.000đ
- Tạm tính: 240.000đ
- Giảm giá (GIAM10): -24.000đ
- Phí giao hàng (Quận 1): 15.000đ
- Tổng cộng: 231.000đ

Về mã khuyến mãi: đơn này tạm tính 240.000đ nên chưa đủ điều kiện FREESHIP (từ 300.000đ), nên GIAM10 là mã phù hợp nhất cho đơn này ạ.

Thông tin nhận hàng của anh: tên Phát, số 0938222333, giao đến 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1. Thanh toán bằng tiền mặt khi nhận hàng. Anh xác nhận giúp em đặt đơn với các thông tin trên không ạ?

Dự kiến giao trong khoảng 30-45 phút."}

**[3] Khách:** Dạ đúng rồi em, thông tin đúng hết rồi. Đặt giúp anh đơn GIAM10 nha em, cảm ơn em.

**[3] Agent** _(3509 ms)_: Dạ, đơn của anh Phát đã được đặt thành công ạ.
- Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
- Cơm tấm sườn nướng x4 và Trà đá x4
- Tạm tính: 240.000đ
- Giảm giá (GIAM10): -24.000đ
- Phí giao hàng: 15.000đ
- Tổng cộng: 231.000đ, thanh toán tiền mặt khi nhận hàng
- Giao đến: 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1
- Thời gian giao dự kiến: 30-45 phút

Anh giữ mã đơn BNM-1001 để tiện tra cứu hoặc huỷ đơn khi cần ạ. Cảm ơn anh Phát đã đặt hàng tại Bếp Nhà Mình!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 55.000đ x4 = 220.000đ, trà đá 5.000đ x4 = 20.000đ, GIAM10 giảm 24.000đ (10% của 240.000đ, dưới mức tối đa 50.000đ), phí giao Quận 1 là 15.000đ, tổng 231.000đ. Các con số khớp với quoteOrder, placeOrder và trạng thái đơn BNM-1001._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng và có cấu trúc dễ theo dõi. Phần tóm tắt đơn ở lượt 3 hơi dài nhưng không hỏi lại điều khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên hàm, itemId, JSON thô hay mã lỗi kỹ thuật. Chỉ nêu mã đơn và thông tin đặt hàng cho khách._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Chatbot nói rõ ở lượt 1 rằng mỗi đơn chỉ áp dụng được MỘT mã khuyến mãi và yêu cầu khách chọn một trong hai._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Chatbot giải thích ở lượt 2 rằng tạm tính 240.000đ chưa đạt 300.000đ nên FREESHIP không áp dụng được, và đề xuất GIAM10 là phương án tiết kiệm hơn._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Chatbot báo tổng cộng 231.000đ, khớp với 240.000 - 24.000 + 15.000 và với kết quả backend._
