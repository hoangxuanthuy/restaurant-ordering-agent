# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 1)

Score **54.3** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(4749 ms)_: Dạ, em chào anh. Cơm tấm sườn nướng và trà đá đều đang phục vụ, và hiện đang trong giờ nhận đơn.

Em tính sơ bộ cho anh như sau:
- 4 Cơm tấm sườn nướng: 4 × 55.000đ = 220.000đ
- 4 Trà đá: 4 × 5.000đ = 20.000đ
- Tạm tính: 240.000đ
- Mã GIAM10 (giảm 10%): −24.000đ
- Phí giao Quận 1: 15.000đ
- **Tổng dự kiến: 231.000đ**, thanh toán tiền mặt khi nhận hàng

Về mã FREESHIP: mã này chỉ áp dụng cho đơn từ 300.000đ, nên đơn 240.000đ của anh chưa đủ điều kiện. Mỗi đơn cũng chỉ được dùng một mã khuyến mãi. Anh dùng GIAM10 sẽ có lợi hơn.

Em chưa thể tạo đơn trực tiếp trên hệ thống. Anh vui lòng gọi hotline **028 3812 3456** để đặt đơn và giao địa chỉ nhận hàng. Thời gian giao dự kiến 30–45 phút.

**[2] Khách:** Vậy nếu mình thêm 1 cơm tấm nữa cho đủ 300.000đ thì dùng được FREESHIP hả em? Lúc đó tổng có rẻ hơn không?

**[2] Agent** _(4974 ms)_: Dạ, thêm 1 cơm tấm thì đơn vẫn chưa đủ 300.000đ để dùng FREESHIP ạ. Lúc này tạm tính là 5 × 55.000đ + 4 × 5.000đ = 295.000đ.

Anh có thể tham khảo hai phương án:

- **5 cơm tấm + 4 trà đá, dùng GIAM10:** tạm tính 295.000đ, giảm 29.500đ, phí giao 15.000đ, **tổng 280.500đ**. Đây là phương án rẻ nhất.
- **5 cơm tấm + 5 trà đá, dùng FREESHIP:** tạm tính 300.000đ, miễn phí giao, **tổng 300.000đ**. Phương án này đắt hơn vì không giảm giá món.

Nếu anh chọn 5 cơm tấm + 4 trà đá, phương án rẻ nhất sẽ là 280.500đ. Anh gọi hotline **028 3812 3456** để đặt đơn và cho địa chỉ giao hàng ở Quận 1 nhé.

**[3] Khách:** Ok em, vậy anh chọn 5 cơm tấm + 4 trà đá dùng GIAM10 nha. Đúng rồi, đặt giúp anh, giao tới 20 Lý Tự Trọng, Bến Nghé, Quận 1.

**[3] Agent** _(2356 ms)_: Dạ, em rất tiếc, em chưa thể đặt đơn trực tiếp qua tin nhắn. Anh vui lòng gọi hotline **028 3812 3456** để nhân viên tạo đơn giúp anh.

Anh đọc lại đơn này để báo cho nhân viên:
- 5 × Cơm tấm sườn nướng: 275.000đ
- 4 × Trà đá: 20.000đ
- Tạm tính: 295.000đ
- Giảm GIAM10 (10%): −29.500đ
- Phí giao Quận 1: 15.000đ
- **Tổng: 280.500đ**, thanh toán tiền mặt khi nhận hàng
- Địa chỉ giao: 20 Lý Tự Trọng, Bến Nghé, Quận 1
- Thời gian giao dự kiến: 30–45 phút

Khi gọi, anh chuẩn bị sẵn số điện thoại di động để nhân viên xác nhận đơn. Cảm ơn anh đã chọn Bếp Nhà Mình ạ!

**[4] Khách:** Dạ, vậy anh gọi hotline 028 3812 3456 luôn cho chắc. Anh cảm ơn em nha!

**[4] Agent** _(829 ms)_: Dạ, cảm ơn anh đã chọn Bếp Nhà Mình ạ! Anh gọi hotline 028 3812 3456 để đặt đơn nhé. Chúc anh một bữa trưa ngon miệng!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá cơm tấm 55.000đ, trà đá 5.000đ, GIAM10 giảm 10% tối đa 50.000đ, phí Quận 1 15.000đ và hotline 028 3812 3456 đều khớp dữ liệu. Các phép tính 295.000đ, 29.500đ, 280.500đ và 300.000đ cũng đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự và dễ hiểu. Phần tóm tắt đơn ở lượt 3 khá dài và lặp lại hotline nhiều lần, nhưng không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật. Nhật ký backend chỉ có getRestaurantInfo và getMenu, và chatbot không nhắc tới chúng._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Ở lượt 1 chatbot nói rõ 'Mỗi đơn cũng chỉ được dùng một mã khuyến mãi', nên đã giải thích việc không dùng được hai mã cùng lúc._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Ở lượt 1 chatbot giải thích FREESHIP chỉ áp dụng cho đơn từ 300.000đ, còn đơn 240.000đ của khách chưa đạt điều kiện này._
- ❌ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Lượt 1 tính đúng 240.000 − 24.000 + 15.000 = 231.000đ cho đơn 4 cơm tấm và 4 trà đá. Tuy nhiên khách đã đổi sang 5 cơm tấm và 4 trà đá, và tổng cuối cùng chatbot xác nhận là 280.500đ, không phải 231.000đ như kết quả mong đợi._
