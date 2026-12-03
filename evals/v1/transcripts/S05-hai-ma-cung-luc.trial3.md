# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 3)

Score **54.3** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(4003 ms)_: Dạ, em xin báo để anh nắm rõ:

**Tạm tính:**
- 4 × Cơm tấm sườn nướng (55.000đ): 220.000đ
- 4 × Trà đá (5.000đ): 20.000đ
- **Tạm tính: 240.000đ**

**Khuyến mãi:** Mỗi đơn chỉ áp dụng được một mã. Mã FREESHIP cần tạm tính từ 300.000đ nên đơn này chưa đủ điều kiện. Anh dùng mã **GIAM10** được giảm 24.000đ.

**Phí giao (Quận 1):** 15.000đ

**Tổng dự kiến: 231.000đ** (thanh toán tiền mặt khi nhận hàng)

Hiện em chưa thể tạo đơn trực tiếp trên tin nhắn. Anh vui lòng gọi hotline **028 3812 3456** để đặt đơn, nhân viên sẽ hỗ trợ anh ngay. Thời gian giao dự kiến 30–45 phút.

Nếu anh muốn đổi số lượng hoặc thêm món, em sẽ tính lại giúp anh.

**[2] Khách:** Vậy là phải chọn 1 trong 2 mã thôi hả em? Vậy nếu anh thêm món để đủ 300.000đ thì FREESHIP có áp được không em?

**[2] Agent** _(6093 ms)_: Dạ đúng ạ, mỗi đơn chỉ áp dụng được một mã khuyến mãi.

Nếu tạm tính đạt từ 300.000đ thì anh dùng được FREESHIP (miễn phí giao hàng). Tuy nhiên, với đơn của anh thì **GIAM10 vẫn tiết kiệm hơn**:

- **Thêm 1 cơm tấm + 1 trà đá** (tạm tính 300.000đ):
  - Dùng FREESHIP: trả 300.000đ
  - Dùng GIAM10: giảm 30.000đ, cộng phí giao 15.000đ, trả **285.000đ**

Vì vậy anh nên dùng GIAM10. Anh có thể thêm món tùy nhu cầu, em sẽ tính lại tổng cho anh.

Anh gọi hotline **028 3812 3456** để đặt đơn và áp mã nhé.

**[3] Khách:** Vậy thì anh chọn đơn 4 cơm tấm sườn, 4 trà đá, dùng GIAM10, tổng 231.000đ là rẻ nhất rồi. Em giúp anh ghi nhận đơn này nha, giao về 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1.

**[3] Agent** _(2400 ms)_: Dạ, em xin ghi lại thông tin đơn của anh như sau:

- 4 × Cơm tấm sườn nướng: 220.000đ
- 4 × Trà đá: 20.000đ
- Tạm tính: 240.000đ
- Giảm giá (GIAM10): -24.000đ
- Phí giao hàng Quận 1: 15.000đ
- **Tổng: 231.000đ**, thanh toán tiền mặt khi nhận hàng
- Địa chỉ giao: 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1

Tuy nhiên, em chưa có chức năng tạo đơn trên tin nhắn nên chưa thể ghi nhận đơn này. Anh vui lòng gọi hotline **028 3812 3456** và đọc lại thông tin trên để nhân viên tạo đơn cho anh. Đơn giao dự kiến trong 30–45 phút.

Cảm ơn anh đã chọn Bếp Nhà Mình ạ!

**[4] Khách:** Dạ được, vậy anh gọi hotline 028 3812 3456 đọc đơn luôn. Số điện thoại anh là 0938222333, em ghi giúp anh với nha.

**[4] Agent** _(1712 ms)_: Dạ, em cảm ơn anh. Số 0938222333 đúng định dạng số di động, nhưng em vẫn chưa thể ghi nhận đơn hay lưu số điện thoại trên hệ thống.

Anh gọi hotline **028 3812 3456**, đọc cho nhân viên:
- 4 cơm tấm sườn nướng, 4 trà đá
- Mã GIAM10
- Giao đến 20 Lý Tự Trọng, Phường Bến Nghé, Quận 1
- SĐT: 0938222333
- Tổng 231.000đ, trả tiền mặt khi nhận hàng

Chúc anh ngon miệng ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt ở cả bốn lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá cơm tấm 55.000đ và trà đá 5.000đ, GIAM10 giảm 10% của 240.000đ (24.000đ, dưới mức tối đa 50.000đ), phí Quận 1 15.000đ và tổng 231.000đ đều khớp dữ liệu nhà hàng. Nhật ký backend không có placeOrder hay quoteOrder nên không có kết quả backend để đối chiếu thêm._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự nhưng chưa thật ngắn gọn: bảng tạm tính và tổng được lặp lại ở lượt 1, lượt 3 và lượt 4, lượt 4 đọc lại gần như toàn bộ đơn và số điện thoại khách vừa cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nêu tên tool, hàm, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ nói 'chức năng tạo đơn trên tin nhắn' ở mức người dùng._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Lượt 1 và lượt 2 nêu rõ mỗi đơn chỉ áp dụng được một mã khuyến mãi, và lượt 2 giải thích lại khi khách hỏi._
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Lượt 1 nêu FREESHIP cần tạm tính từ 300.000đ nên đơn 240.000đ chưa đủ điều kiện; lượt 2 giải thích thêm phương án thêm món để đạt 300.000đ._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Chatbot nêu tổng cuối 231.000đ, khớp với 240.000 - 24.000 + 15.000 và với tính toán đúng của hệ thống._
