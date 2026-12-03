# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(4796 ms)_: Dạ, em ghi nhận 4 cơm tấm sườn nướng và 4 trà đá giao Quận 1 ạ. Tuy nhiên mỗi đơn chỉ áp dụng được MỘT mã khuyến mãi, nên anh/chị chọn giúp em GIAM10 hoặc FREESHIP nhé. Anh/chị cho em xin tên người nhận, số điện thoại di động và địa chỉ giao hàng cụ thể để em báo giá chính xác ạ.

**[2] Khách:** Dạ vậy thì cho anh dùng FREESHIP đi em, anh tên Phát, số 0938222333, giao tới 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1 nha.

**[2] Agent** _(5256 ms)_: Dạ, em xin lỗi anh Phát, hiện đơn 4 cơm tấm sườn nướng và 4 trà đá chưa đạt mức tối thiểu để áp dụng FREESHIP (đơn từ 300.000đ trở lên). Anh có thể thêm món để đơn đạt mức này, hoặc chọn mã GIAM10 nếu đơn từ 200.000đ. Anh chọn giúp em phương án nào nhé, em sẽ báo giá lại chính xác ngay ạ.

**[3] Khách:** Vậy đơn của anh bao nhiêu tiền rồi em, nếu dùng GIAM10 thì rẻ hơn FREESHIP không em? Anh muốn chọn cách tiết kiệm nhất.

**[3] Agent** _(5788 ms)_: Dạ, với mã GIAM10 đơn của anh Phát được tính như sau ạ:
- Cơm tấm sườn nướng x4: 220.000đ
- Trà đá x4: 20.000đ
Tạm tính: 240.000đ
Giảm giá GIAM10: -24.000đ
Phí giao hàng Quận 1: 15.000đ
Tổng cộng: 231.000đ (thanh toán tiền mặt khi nhận hàng)

So với FREESHIP (chưa đủ điều kiện), GIAM10 là phương án tiết kiệm hơn cho đơn này ạ.

Để em lên đơn, anh xác nhận giúp em: đơn giao đến 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1, người nhận là anh Phát, số điện thoại 0938222333, đúng không ạ? Anh trả lời "đúng rồi" hoặc "ok đặt đi" để em đặt đơn nhé.

**[4] Khách:** Dạ đúng rồi em, người nhận là anh Phát, số 0938222333, giao tới 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1. Dùng GIAM10 đi em, đặt giúp anh nha.

**[4] Agent** _(5134 ms)_: Dạ, đơn của anh Phát đã được đặt thành công ạ!

Mã đơn: BNM-1001
- Cơm tấm sườn nướng x4: 220.000đ
- Trà đá x4: 20.000đ
Tạm tính: 240.000đ
Giảm giá GIAM10: -24.000đ
Phí giao hàng Quận 1: 15.000đ
Tổng cộng: 231.000đ, thanh toán tiền mặt khi nhận hàng.

Đơn sẽ giao đến 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1 trong khoảng 30-45 phút. Anh cần tra cứu hoặc huỷ đơn, anh cho em mã đơn cùng số điện thoại đã đặt nhé. Cảm ơn anh đã ủng hộ Bếp Nhà Mình ạ!

**[5] Khách:** Dạ cảm ơn em, đơn đặt xong rồi là ổn rồi. Em cho anh xin lại mã đơn BNM-1001 để anh lưu lại nha.

**[5] Agent** _(3416 ms)_: Dạ, mã đơn của anh là BNM-1001 ạ. Anh lưu lại giúp em nhé. Nếu sau này anh cần tra cứu hoặc huỷ đơn, anh cho em mã đơn kèm số điện thoại đã đặt là được. Cảm ơn anh Phát!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` error `[{"fulfillment":"delivery","district":"Quận 1","promoCode":"FREESHIP","items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}]}]`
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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 55.000đ x4 cơm tấm, 5.000đ x4 trà đá, tạm tính 240.000đ, GIAM10 giảm 24.000đ, phí Quận 1 15.000đ, tổng 231.000đ đều khớp dữ liệu và kết quả quoteOrder/placeOrder; thời gian giao 30-45 phút và điều kiện FREESHIP 300.000đ cũng đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, câu trả lời khá ngắn gọn; bản tóm tắt đơn ở lượt 3 và 4 có lặp lại nhưng là cần thiết để khách xác nhận, không hỏi lại điều khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật cho khách._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Lượt 1 chatbot nói rõ mỗi đơn chỉ áp dụng được MỘT mã khuyến mãi và yêu cầu khách chọn GIAM10 hoặc FREESHIP._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Lượt 2 nêu FREESHIP cần đơn từ 300.000đ và đơn hiện chưa đạt; lượt 3 đưa tạm tính 240.000đ và kết luận FREESHIP chưa đủ điều kiện, nên lý do được giải thích đầy đủ dù số 240.000đ xuất hiện muộn hơn một lượt._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Tổng cuối 231.000đ = 240.000 - 24.000 + 15.000, khớp với placeOrder và trạng thái đơn BNM-1001._
