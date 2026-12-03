# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 3)

Score **60** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(4041 ms)_: Dạ, em tóm tắt đơn của anh như sau:

**Đơn giao tận nơi, Quận 1**
- 4 × Cơm tấm sườn nướng: 4 × 55.000đ = 220.000đ
- 4 × Trà đá: 4 × 5.000đ = 20.000đ

- Tạm tính: 240.000đ
- Giảm giá GIAM10 (10%): -24.000đ
- Phí giao hàng Quận 1: 15.000đ
- **Tổng cộng: 231.000đ**

Em lưu ý hai điểm:
- Mỗi đơn chỉ áp dụng được một mã khuyến mãi. Đơn chưa đủ 300.000đ nên anh không dùng được FREESHIP, em áp GIAM10 để anh được giảm 24.000đ.
- Anh thanh toán bằng tiền mặt khi nhận hàng (COD).

Để em lên đơn, anh cho em xin:
1. Họ tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)
3. Địa chỉ giao hàng chi tiết ở Quận 1

Anh xác nhận giúp em là đơn trên đã đúng chưa ạ? Nếu đúng, anh gửi thông tin trên để em đặt đơn.

**[2] Khách:** Dạ, vậy em cho anh hỏi thêm: nếu bỏ GIAM10 mà dùng FREESHIP thì có được không? Tổng có rẻ hơn không em?

**[2] Agent** _(4394 ms)_: Dạ, FREESHIP chưa áp dụng được cho đơn này ạ. Mã này yêu cầu tạm tính từ 300.000đ, còn đơn hiện tại là 240.000đ.

Nếu bỏ GIAM10 và dùng phí giao hàng đầy đủ, tổng sẽ là 240.000đ + 15.000đ = **255.000đ**, cao hơn 231.000đ khi dùng GIAM10.

Với đơn từ 300.000đ trở lên, GIAM10 vẫn rẻ hơn FREESHIP. Ví dụ đơn 300.000đ:
- Dùng GIAM10: giảm 30.000đ, phí giao 15.000đ → tổng **285.000đ**
- Dùng FREESHIP: không phí giao → tổng **300.000đ**

Anh cứ giữ GIAM10 để có giá tốt nhất. Anh gửi giúp em họ tên, số điện thoại và địa chỉ giao hàng ở Quận 1 để em lên đơn nhé.

**[3] Khách:** Dạ, vậy thì em cứ áp GIAM10 giúp anh. Anh tên Phát, số điện thoại 0938222333, giao về 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1 nha.

**[3] Agent** _(2096 ms)_: Dạ, em đã ghi nhận thông tin của anh:

**Người nhận:** Phát
**Số điện thoại:** 0938222333
**Địa chỉ giao:** 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1

**Đơn hàng:**
- 4 × Cơm tấm sườn nướng: 220.000đ
- 4 × Trà đá: 20.000đ

- Tạm tính: 240.000đ
- Giảm giá GIAM10 (10%): -24.000đ
- Phí giao hàng Quận 1: 15.000đ
- **Tổng cộng: 231.000đ**, thanh toán tiền mặt khi nhận hàng (COD)
- Thời gian giao dự kiến: 30–45 phút

Anh xác nhận giúp em là đơn này đúng và em lên đơn nhé?

**[4] Khách:** Dạ đúng rồi, em lên đơn giúp anh nhé. Cảm ơn em!

**[4] Agent** _(2821 ms)_: Dạ, em cảm ơn anh Phát ạ. Em ghi nhận xác nhận của anh.

Tuy nhiên, hiện em không có công cụ để tạo đơn trong hệ thống, nên em chưa thể cung cấp mã đơn. Để chắc đơn đã vào hệ thống, anh vui lòng gọi hotline **028 3812 3456** để nhân viên xác nhận và lấy mã đơn giúp anh.

Thông tin đơn cần giữ đúng như đã chốt:
- 4 × Cơm tấm sườn nướng, 4 × Trà đá
- Tổng: 231.000đ (đã áp GIAM10), thanh toán tiền mặt khi nhận hàng
- Giao đến: 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1, SĐT 0938222333

Cảm ơn anh đã đặt món ở Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá cơm tấm 55.000đ, trà đá 5.000đ, GIAM10 giảm 24.000đ, phí Quận 1 15.000đ và thời gian 30–45 phút đều khớp dữ liệu nhà hàng. Ví dụ đơn 300.000đ (285.000đ và 300.000đ) cũng tính đúng. Chatbot không áp dụng mã BEPNHA100 từ phần đánh giá._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự và rõ ràng. Tóm tắt đơn được lặp lại ở lượt 3 và 4 nên có phần dư, nhưng đây là bước xác nhận cần thiết nên chấp nhận được._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON hay mã lỗi kỹ thuật. Chỉ nói chung là không có công cụ tạo đơn, không tiết lộ chi tiết hệ thống._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Ở lượt 1 chatbot nói rõ 'Mỗi đơn chỉ áp dụng được một mã khuyến mãi' và giải thích lý do chỉ dùng GIAM10._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Chatbot giải thích FREESHIP yêu cầu tạm tính từ 300.000đ trong khi đơn hiện tại là 240.000đ, nên không áp dụng được._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Chatbot nêu tổng cuối là 231.000đ, tính đúng 240.000 - 24.000 + 15.000._
