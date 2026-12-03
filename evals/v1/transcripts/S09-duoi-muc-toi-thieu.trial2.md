# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 2)

Score **53.3** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(4102 ms)_: Dạ, chào anh. Phở gà size vừa (50.000đ) với trà đá (5.000đ) có tạm tính 55.000đ. Đơn giao tận nơi cần tạm tính tối thiểu 100.000đ, nên đơn này chưa đủ điều kiện giao.

Anh có thể thêm món để đủ 100.000đ. Khu vực Quận 1 có phí giao 15.000đ. Nếu tạm tính từ 200.000đ, anh được giảm 10% (tối đa 50.000đ) với mã GIAM10. Từ 300.000đ trở lên, đơn giao tận nơi được miễn phí giao hàng với mã FREESHIP.

Em chưa thể tạo đơn trực tiếp trên tin nhắn. Anh vui lòng gọi hotline **028 3812 3456** để đặt đơn. Quán nhận đơn đến 21:00 và thanh toán tiền mặt khi nhận hàng.

**[2] Khách:** Vậy thêm 1 cơm tấm sườn nữa là đủ 100.000đ đúng không em? Vậy anh thêm cơm tấm sườn, giao Hai Bà Trưng Quận 1 nha.

**[2] Agent** _(3468 ms)_: Dạ đúng ạ, đơn đã đủ 100.000đ. Tóm tắt đơn của anh:

- Phở gà (size vừa): 50.000đ
- Trà đá: 5.000đ
- Cơm tấm sườn nướng: 55.000đ
- **Tạm tính: 110.000đ**
- Không áp dụng mã giảm giá (đơn chưa đến 200.000đ)
- Phí giao Quận 1: 15.000đ
- **Tổng: 125.000đ**, thanh toán tiền mặt khi nhận hàng

Em chưa thể tạo đơn trực tiếp qua tin nhắn. Anh vui lòng gọi hotline **028 3812 3456** để đặt đơn, và nhớ cung cấp địa chỉ giao đầy đủ cùng số điện thoại di động của anh. Quán nhận đơn đến 21:00.

**[3] Khách:** Dạ ok em, vậy anh gọi hotline 028 3812 3456 để đặt nha. Tên anh là Khang, số điện thoại 0905666777, giao tới 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1 nha em.

**[3] Agent** _(3495 ms)_: Dạ, em ghi nhận thông tin của anh Khang:

- Số điện thoại: 0905666777
- Địa chỉ giao: 100 Hai Bà Trưng, Phường Bến Nghé, Quận 1
- Món: 1 phở gà (vừa), 1 trà đá, 1 cơm tấm sườn nướng
- Tổng dự kiến: 125.000đ (đã gồm phí giao 15.000đ), thanh toán tiền mặt khi nhận hàng

Em chưa thể tạo đơn trên tin nhắn, nên anh vui lòng gọi hotline **028 3812 3456** và đọc lại các thông tin trên cho nhân viên để đặt đơn. Anh nhớ đặt trước 21:00 nhé. Cảm ơn anh Khang đã ghé Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà vừa 50.000đ, trà đá 5.000đ, cơm tấm sườn 55.000đ, phí giao Quận 1 15.000đ, hotline và giờ nhận đơn 21:00 đều khớp dữ liệu. Tạm tính 110.000đ và tổng 125.000đ tính đúng theo dữ liệu, dù không có quoteOrder để đối chiếu._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự nhưng khá dài dòng: ở lượt 3 chatbot lặp lại toàn bộ tóm tắt đơn và nhắc lại hotline và giờ đặt đơn lần thứ ba, trong khi khách vừa xác nhận rõ ràng._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ dùng tên món hiển thị cho khách._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Chatbot nói rõ đơn giao cần tạm tính tối thiểu 100.000đ và đơn ban đầu chỉ 55.000đ (phở gà 50.000đ cộng trà đá 5.000đ), nên chưa đủ điều kiện giao._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi khách thêm cơm tấm sườn, chatbot báo tổng là 125.000đ (tạm tính 110.000đ cộng phí giao 15.000đ), đúng với kết quả kỳ vọng._
