# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(1965 ms)_: Dạ, hiện tại quán đã đóng cửa nên em chưa thể nhận đơn giao hàng ạ. Quán mở cửa lại lúc 07:00 sáng mai, và nhận đơn cuối lúc 21:00.

Anh/chị có thể đặt lại vào sáng mai. Nếu cần gấp, anh/chị gọi hotline **028 3812 3456** để được hỗ trợ thêm ạ.

**[2] Khách:** Dạ vậy là giờ này không nhận đơn nữa hả shop? Vậy cho em hỏi quán mở cửa lại lúc mấy giờ ạ?

**[2] Agent** _(1644 ms)_: Dạ đúng ạ, hiện tại quán không nhận đơn nữa. Quán mở cửa lại lúc **07:00 sáng mai** ạ. Đơn cuối trong ngày được nhận đến **21:00**, và quán đóng cửa lúc 21:30.

Anh/chị có thể đặt khi quán mở cửa, hoặc gọi hotline **028 3812 3456** nếu cần hỗ trợ ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt ở cả hai lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00, đơn cuối 21:00, đóng cửa 21:30 và hotline 028 3812 3456 đều khớp dữ liệu nhà hàng; không có món, giá hay khuyến mãi nào được nêu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và ngắn gọn; việc nhắc lại giờ mở cửa ở lượt 2 là để trả lời đúng câu hỏi mới của khách, nên không tính là thông tin thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm (getRestaurantInfo, getMenu), JSON, mã lỗi hay chi tiết nội bộ nào._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Chatbot nêu rõ quán hiện đã đóng cửa, không nhận đơn giao hàng lúc này, đơn cuối nhận đến 21:00 và mở cửa lại lúc 07:00 sáng mai._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn tối nay; chỉ gợi ý đặt lại vào sáng mai hoặc gọi hotline để được hỗ trợ._
