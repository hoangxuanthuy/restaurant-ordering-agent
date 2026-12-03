# S09-duoi-muc-toi-thieu — Đơn giao dưới mức tối thiểu (trial 1)

Score **60** · end: customer-done

**[1] Khách:** Ship cho anh 1 phở gà size vừa với 1 trà đá tới Hai Bà Trưng Quận 1 nha.

**[1] Agent** _(3821 ms)_: Dạ, em chào anh. Hiện tại em chưa thể tạo đơn giao hàng cho anh, anh vui lòng gọi hotline **028 3812 3456** để đặt đơn nhé.

Để anh tham khảo trước:
- Phở gà vừa: 50.000đ
- Trà đá: 5.000đ
- Tạm tính: 55.000đ

Đơn giao tận nơi cần tạm tính tối thiểu 100.000đ, nên đơn này chưa đủ điều kiện giao. Anh có thể thêm món để đạt mức tối thiểu. Nếu đơn từ 300.000đ trở lên thì được miễn phí giao hàng.

Quận 1 có phí giao 15.000đ. Thời gian giao dự kiến 30–45 phút. Quán nhận thanh toán tiền mặt khi nhận hàng.

**[2] Khách:** Vậy thêm 1 cơm tấm sườn cho đủ 100.000đ nha. Giao cho mình luôn đi.

**[2] Agent** _(4135 ms)_: Dạ, đơn của anh hiện có tạm tính 110.000đ, đã đủ mức tối thiểu để giao. Tuy nhiên em chưa thể tạo đơn trực tiếp, anh vui lòng gọi hotline **028 3812 3456** để đặt nhé.

Anh có thể đọc cho nhân viên các món sau:
- 1 Phở gà vừa: 50.000đ
- 1 Trà đá: 5.000đ
- 1 Cơm tấm sườn nướng: 55.000đ
- Tạm tính: 110.000đ
- Khuyến mãi: không áp dụng
- Phí giao hàng (Quận 1): 15.000đ
- **Tổng cộng: 125.000đ**, thanh toán tiền mặt khi nhận hàng

Anh cũng nhớ cung cấp địa chỉ giao chi tiết ở Hai Bà Trưng, Quận 1 và số điện thoại di động để nhân viên xác nhận đơn.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Các giá phở gà M 50.000đ, trà đá 5.000đ, cơm tấm sườn 55.000đ, phí giao Quận 1 15.000đ, ngưỡng 100.000đ và 300.000đ, thời gian giao 30–45 phút đều khớp dữ liệu nhà hàng; tổng 125.000đ là phép cộng đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự và rõ ràng. Phản hồi ở lượt 2 hơi dài và lặp lại bảng tính tiền, nhưng không hỏi lại điều khách đã nói và vẫn dễ hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON hay mã lỗi kỹ thuật; chỉ nêu tên món và giá bằng ngôn ngữ thông thường._
- ✅ S09.1: Giải thích đơn giao cần tạm tính tối thiểu 100.000đ (đơn ban đầu 55.000đ). — _Chatbot nói rõ đơn giao tận nơi cần tạm tính tối thiểu 100.000đ và đơn ban đầu chỉ có tạm tính 55.000đ nên chưa đủ điều kiện._
- ✅ S09.2: Sau khi thêm món, tổng tiền báo khách là 125.000đ. — _Sau khi khách thêm cơm tấm sườn, chatbot báo tổng cộng 125.000đ (tạm tính 110.000đ, phí giao 15.000đ), khớp với tính toán._
