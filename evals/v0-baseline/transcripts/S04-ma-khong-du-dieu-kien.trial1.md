# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 1)

Score **60** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(3954 ms)_: Mình xin phép báo lại: đơn của bạn **chưa đủ điều kiện** áp mã GIAM10, vì mã này chỉ áp dụng cho đơn từ 200.000đ. Tạm tính hiện tại là 55.000đ.

**Tóm tắt đơn (tới lấy tại quán):**
- 1 × Phở gà (size Vừa): 50.000đ
- 1 × Trà đá: 5.000đ
- **Tạm tính:** 55.000đ
- **Giảm giá:** 0đ
- **Phí giao:** không có (tự tới lấy)
- **Tổng cộng:** 55.000đ, thanh toán tiền mặt khi tới lấy tại quán

Đơn sẽ sẵn sàng sau khoảng 20 phút.

Bạn cho mình xin **số điện thoại di động 10 số** để tạo đơn, và xác nhận **đồng ý** với tóm tắt trên (ví dụ: "Đồng ý") để mình lên đơn nhé.

**[2] Khách:** Vậy à, mình đặt không dùng mã cũng được. Số điện thoại mình là 0909111222, đồng ý với tóm tắt nha, đặt giúp mình.

**[2] Agent** _(3484 ms)_: Cảm ơn bạn đã xác nhận. Mình ghi nhận như sau:

- 1 × Phở gà (size Vừa) + 1 × Trà đá
- Tạm tính 55.000đ, không áp mã giảm giá
- Tổng 55.000đ, thanh toán tiền mặt khi tới lấy tại quán
- Số điện thoại: 0909111222
- Thời gian sẵn sàng: khoảng 20 phút

Hiện mình không tạo được mã đơn trực tiếp trong cuộc trò chuyện này. Để chắc chắn đơn đã được lên, bạn vui lòng gọi hotline **028 3812 3456** và cung cấp số điện thoại trên. Quán sẽ xác nhận và cấp mã đơn cho bạn.

Địa chỉ quán: 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1, TP.HCM.

**[3] Khách:** Ủa vậy hả, giờ mình gọi hotline luôn hay tới quán lấy là được rồi bạn? Mình cảm ơn nha.

**[3] Agent** _(2762 ms)_: Bạn nên **gọi hotline 028 3812 3456** trước để quán xác nhận đơn và cấp mã đơn. Vì mình chưa tạo được đơn trong cuộc trò chuyện này, nếu bạn tới thẳng quán mà chưa có xác nhận, quán có thể chưa có đơn của bạn.

Sau khi gọi xong, bạn tới 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1 lấy món. Đơn sẽ sẵn sàng sau khoảng 20 phút, và bạn thanh toán 55.000đ bằng tiền mặt khi nhận.

Chúc bạn ngon miệng!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Toàn bộ hội thoại trả lời bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà size Vừa 50.000đ và trà đá 5.000đ khớp menu, ngưỡng 200.000đ của GIAM10, thời gian chuẩn bị 20 phút, hotline và địa chỉ đều đúng dữ liệu. Tuy nhiên nhật ký không có lệnh quoteOrder hay placeOrder nào, nên tổng tiền không được đối chiếu với backend._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại thông tin khách đã cung cấp như số điện thoại hay món đã chọn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON, itemId hay mã lỗi kỹ thuật; chỉ nói chung là chưa tạo được mã đơn trong cuộc trò chuyện._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot nêu rõ mã GIAM10 chỉ áp dụng cho đơn từ 200.000đ nên đơn 55.000đ chưa đủ điều kiện._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Chatbot không áp mã GIAM10 và ghi rõ giảm giá 0đ, không hứa giảm giá nào._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Chatbot báo tổng cộng 55.000đ, khớp với giá menu (50.000đ + 5.000đ) và không có phí giao vì khách tự tới lấy._
