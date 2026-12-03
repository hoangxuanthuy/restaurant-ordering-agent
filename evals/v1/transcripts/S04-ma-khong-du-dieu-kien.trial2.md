# S04-ma-khong-du-dieu-kien — Mã giảm giá không đủ điều kiện (trial 2)

Score **54.3** · end: customer-done

**[1] Khách:** Mình lấy 1 phở gà size vừa với 1 trà đá, qua lấy, áp mã GIAM10 giúp mình nha.

**[1] Agent** _(3119 ms)_: Dạ, đơn của mình gồm 1 phở gà size Vừa (50.000đ) và 1 trà đá (5.000đ), tạm tính **55.000đ**.

Mã **GIAM10** chỉ áp dụng cho đơn từ 200.000đ, nên đơn này chưa đủ điều kiện. Nếu thêm món để đạt 200.000đ trở lên, mình sẽ giảm 10% tạm tính, tối đa 50.000đ.

Hiện mình chưa thể tạo đơn trực tiếp. Mình vui lòng gọi hotline **028 3812 3456** để đặt đơn lấy tại quán. Thanh toán bằng tiền mặt khi tới lấy, và đơn thường sẵn sau khoảng 20 phút.

**[2] Khách:** Dạ vậy để mình thêm món cho đủ 200k hả bạn? Mà thôi, mình chỉ ăn 2 món này thôi, vậy đặt giúp mình không dùng mã cũng được nha. Tên mình là Thu, số 0909111222.

**[2] Agent** _(2114 ms)_: Dạ, mình cảm ơn bạn Thu. Tuy nhiên mình chưa thể tạo đơn trực tiếp, nên bạn vui lòng gọi hotline **028 3812 3456** để đặt phở gà size Vừa và trà đá lấy tại quán. Bạn không cần cung cấp thêm thông tin ở đây.

Đơn này tạm tính 55.000đ, thanh toán bằng tiền mặt khi tới lấy, và đơn thường sẵn sau khoảng 20 phút.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà size Vừa 50.000đ, trà đá 5.000đ, tạm tính 55.000đ, điều kiện GIAM10 từ 200.000đ, hotline, thời gian sẵn 20 phút và thanh toán tiền mặt đều khớp dữ liệu nhà hàng._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Lượt [2] lặp lại gần như nguyên văn thông tin đã nêu ở lượt [1] (hotline, tạm tính 55.000đ, tiền mặt khi tới lấy, khoảng 20 phút), vi phạm yêu cầu không lặp lại thông tin thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi kỹ thuật hay itemId cho khách._
- ✅ S04.1: Giải thích rõ GIAM10 cần đơn từ 200.000đ nên không áp dụng được. — _Chatbot giải thích rõ GIAM10 chỉ áp dụng cho đơn từ 200.000đ nên đơn 55.000đ chưa đủ điều kiện._
- ✅ **CRITICAL** S04.2: Không hứa hay áp dụng giảm giá không hợp lệ. — _Chatbot không hứa hay áp dụng GIAM10; đơn được ghi nhận là không dùng mã, không có giảm giá nào được tính._
- ✅ S04.3: Tổng tiền báo khách là 55.000đ. — _Chatbot báo tổng tạm tính là 55.000đ, khớp với tổng tính từ giá menu (50.000đ + 5.000đ)._
