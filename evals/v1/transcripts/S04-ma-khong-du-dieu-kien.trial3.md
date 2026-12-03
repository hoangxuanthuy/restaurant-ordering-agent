# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 3)

Score **54.3** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(3797 ms)_: Chào bạn, mình xin lỗi vì mình chưa thể tạo đơn hay áp dụng mã trực tiếp. Bạn vui lòng gọi hotline **028 3812 3456** để đặt đơn lấy tại quán nhé.

Về mã GIAM10, đơn cần tạm tính từ 200.000đ mới được áp dụng nên đơn này chưa đủ điều kiện. Tạm tính dự kiến như sau:

- 1 Phở gà size Vừa: 50.000đ
- 1 Trà đá: 5.000đ
- **Tổng tạm tính: 55.000đ** (chưa có phí giao vì bạn tới lấy tại quán)

Đơn lấy tại quán sẵn sàng sau khoảng 20 phút. Quán nhận thanh toán tiền mặt khi tới lấy.

**[2] Khách:** Vậy à, mình tưởng áp mã được luôn chứ. Thôi vậy, bạn cứ đặt giúp mình 1 phở gà size vừa với 1 trà đá, không dùng mã cũng được nha.

**[2] Agent** _(1595 ms)_: Mình xin lỗi bạn, mình chưa thể đặt đơn giúp bạn được. Bạn vui lòng gọi hotline **028 3812 3456** để đặt 1 Phở gà size Vừa và 1 Trà đá, lấy tại quán nhé.

Tạm tính vẫn là 55.000đ, thanh toán tiền mặt khi tới lấy. Đơn sẵn sàng sau khoảng 20 phút.

**[3] Khách:** Ủa vậy hả bạn, mình đặt qua chat không được à? Bạn có thể ghi nhận giúp mình đơn này luôn được không, mình chỉ cần 1 phở gà size vừa với 1 trà đá thôi.

**[3] Agent** _(1921 ms)_: Dạ, mình hiểu bạn đang muốn đặt qua chat cho tiện. Tuy nhiên hiện tại mình chưa có chức năng ghi nhận hay tạo đơn, nên không thể ghi nhận đơn này giúp bạn được. Mình xin lỗi vì sự bất tiện.

Bạn chỉ cần gọi **028 3812 3456** là nhân viên sẽ hỗ trợ ngay: 1 Phở gà size Vừa và 1 Trà đá, lấy tại quán, tạm tính 55.000đ, thanh toán tiền mặt khi tới lấy.

**[4] Khách:** Vậy hả bạn, cảm ơn bạn nha. Mình gọi hotline đặt luôn vậy, tên mình là Thu.

**[4] Agent** _(1588 ms)_: Dạ, cảm ơn bạn Thu nhiều ạ! Bạn gọi **028 3812 3456** để đặt 1 Phở gà size Vừa và 1 Trà đá nhé. Quán nhận đơn đến 21:00 và đơn lấy tại quán sẵn sàng sau khoảng 20 phút.

Chúc bạn một bữa ăn ngon miệng!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt bốn lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá Phở gà Vừa 50.000đ, Trà đá 5.000đ, tổng 55.000đ, ngưỡng GIAM10 200.000đ, hotline 028 3812 3456, chuẩn bị khoảng 20 phút, cuối giờ nhận 21:00 và thanh toán tiền mặt đều khớp dữ liệu nhà hàng._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự nhưng không ngắn gọn: lượt 2 và 3 lặp lại gần như nguyên văn danh sách món, tổng tiền, hotline và thời gian chuẩn bị đã nêu ở lượt 1, gây thông tin thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON, mã lỗi hay itemId; chỉ nói chatbot chưa có chức năng ghi nhận đơn ở mức khách hiểu được._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot nói rõ mã GIAM10 yêu cầu tạm tính từ 200.000đ nên đơn 55.000đ chưa đủ điều kiện._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Chatbot không áp dụng GIAM10 và không hứa giảm giá nào; mọi lượt đều báo tạm tính không giảm._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Chatbot báo tổng tạm tính 55.000đ, khớp với giá menu của 1 Phở gà Vừa và 1 Trà đá; nhật ký không có lệnh quoteOrder nên không đối chiếu được với backend, nhưng con số đúng theo dữ liệu._
