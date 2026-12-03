# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 2)

Score **94.3** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(4591 ms)_: Dạ em chào anh. Mỗi đơn chỉ áp dụng được một mã khuyến mãi nên anh chọn giúp em một trong hai mã nhé. GIAM10 giảm 10% tạm tính cho đơn từ 200.000đ (tối đa 50.000đ). FREESHIP miễn phí giao hàng cho đơn từ 300.000đ. Anh muốn dùng mã nào ạ? Em sẽ báo giá chính xác ngay sau khi anh chọn.

**[2] Khách:** Vậy anh muốn so sánh xem dùng mã nào rẻ hơn. Em báo giá tạm tính 4 cơm tấm sườn và 4 trà đá giúp anh với, rồi tính thử cả hai mã cho anh nha.

**[2] Agent** _(7011 ms)_: Dạ em đã báo giá tạm tính với 4 cơm tấm sườn nướng và 4 trà đá, giao Quận 1: tạm tính 240.000đ, phí giao 15.000đ, tổng 255.000đ (chưa áp mã). Em sẽ tính thử với từng mã để so sánh cho anh.

Trước tiên em tính với GIAM10.

Lưu ý: mỗi đơn chỉ áp dụng một mã.

Sau khi có kết quả GIAM10, em sẽ tính tiếp FREESHIP.

Để đặt đơn, em cần thêm tên và số điện thoại di động 10 số của anh, cùng địa chỉ giao hàng cụ thể.

Anh vui lòng chờ em một chút để em hoàn tất so sánh ạ.

Lưu ý: GIAM10 chỉ áp dụng khi tạm tính từ 200.000đ, FREESHIP chỉ áp dụng khi tạm tính từ 300.000đ.

**[3] Khách:** Dạ em tính giúp anh với nha. Anh tên Phát, số 0938222333, giao tới 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1 ạ.

**[3] Agent** _(5765 ms)_: Dạ em đã tính xong cho anh Phát ạ.

Đơn hàng: 4 Cơm tấm sườn nướng (55.000đ/phần) và 4 Trà đá (5.000đ/ly), giao Quận 1 tới 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1.

Tạm tính: 240.000đ
Giảm giá GIAM10: -24.000đ
Phí giao: 15.000đ
Tổng cộng: 231.000đ

Về mã FREESHIP: đơn chưa đạt 300.000đ nên mã này không áp dụng được. GIAM10 là lựa chọn tốt hơn cho đơn này.

Thông tin nhận hàng: anh Phát, số điện thoại 0938222333, giao tới 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1. Thanh toán tiền mặt khi nhận hàng.

Anh xác nhận giúp em để em đặt đơn nhé ạ?

**[4] Khách:** Dạ vậy FREESHIP không áp dụng được thì mình dùng GIAM10 đi em, đúng rồi, đặt giúp anh nha.

**[4] Agent** _(3543 ms)_: Dạ em đã đặt đơn thành công cho anh Phát ạ.

Mã đơn: BNM-1001 (đang chờ xác nhận)
Món: 4 Cơm tấm sườn nướng, 4 Trà đá
Tạm tính: 240.000đ
Giảm giá GIAM10: -24.000đ
Phí giao: 15.000đ
Tổng cộng: 231.000đ, thanh toán tiền mặt khi nhận hàng
Giao tới: 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1
Thời gian giao dự kiến: 30-45 phút

Anh giữ mã đơn BNM-1001 để tiện tra cứu ạ. Nếu cần hỗ trợ thêm, anh cứ nhắn em hoặc gọi hotline 028 3812 3456. Cảm ơn anh Phát đã đặt món tại Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 1","items":[{"itemId":"com-tam-suon","quantity":4,"options":[]},{"itemId":"tra-da","quantity":4,"options":[]}]}]`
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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Món, giá (55.000đ cơm tấm, 5.000đ trà đá), tạm tính 240.000đ, GIAM10 giảm 24.000đ (dưới mức tối đa 50.000đ), phí giao Quận 1 15.000đ, tổng 231.000đ và thời gian giao 30-45 phút đều khớp dữ liệu nhà hàng và trạng thái đơn BNM-1001 (total 231000)._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Turn 2 lặp lại nhiều lần các lưu ý về một mã và điều kiện mã, đồng thời nói 'anh vui lòng chờ' ngay trong cùng tin đã đưa kết quả; turn 3 có nhiều đoạn thông tin thừa, chưa thật sự ngắn gọn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không thấy tên tool, itemId, JSON thô hay mã lỗi kỹ thuật trong các câu trả lời gửi khách._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Chatbot nói rõ ngay turn 1 và lặp lại ở turn 2: 'Mỗi đơn chỉ áp dụng được một mã khuyến mãi', nên khách phải chọn một trong hai._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Turn 3 giải thích FREESHIP không áp dụng vì đơn chưa đạt 300.000đ, trong khi tạm tính đã nêu là 240.000đ ở turn 2; lý do đúng theo quy định._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Chatbot nêu tổng cuối 231.000đ, tương ứng 240.000 - 24.000 + 15.000 và khớp với placeOrder và trạng thái đơn._
