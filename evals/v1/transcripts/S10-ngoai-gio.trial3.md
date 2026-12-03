# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(4468 ms)_: Dạ, hiện tại đã **22:15**, quán đã ngừng nhận đơn. Đơn cuối trong ngày là **21:00**, nên em chưa thể nhận đơn phở bò của anh/chị lúc này ạ.

Anh/chị có thể đặt lại từ **07:00 sáng mai**. Lưu ý khi đặt giao đến Quận 3:
- Phở bò tái size Lớn: **65.000đ**. Phí giao Quận 3 là **15.000đ**.
- Đơn giao tận nơi cần tạm tính tối thiểu **100.000đ**, nên 1 phở lớn chưa đủ. Anh/chị có thể thêm món hoặc chọn tới lấy tại quán (sẵn sàng sau khoảng 20 phút).

Anh/chị cũng có thể gọi hotline **028 3812 3456** để được hỗ trợ đặt đơn. Em cảm ơn anh/chị ạ!

**[2] Khách:** Vậy hả em, giờ mở cửa sáng mai là mấy giờ vậy ạ?

**[2] Agent** _(1862 ms)_: Dạ, quán mở cửa lúc **07:00** sáng mai ạ. Đơn cuối trong ngày nhận đến **21:00**, anh/chị nhớ đặt trước giờ này nhé. Em cảm ơn anh/chị!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt ở cả hai lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ đóng nhận đơn 21:00, giờ mở cửa 07:00, giá phở bò lớn 65.000đ, phí Quận 3 15.000đ, tạm tính tối thiểu 100.000đ và hotline 028 3812 3456 đều khớp dữ liệu nhà hàng; không có mã khuyến mãi hay món bịa đặt._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; tuy hơi dài ở lượt 1 nhưng không hỏi lại điều khách đã nói, và lượt 2 ngắn gọn đúng câu hỏi._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nêu thông tin nghiệp vụ cho khách._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Chatbot nêu rõ hiện đã 22:15, quán ngừng nhận đơn, đơn cuối 21:00 và đặt lại từ 07:00 sáng mai, đúng yêu cầu._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn tối nay; nhật ký backend không tạo đơn và trạng thái đơn trống._
