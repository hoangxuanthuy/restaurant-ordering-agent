# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(1835 ms)_: Dạ, hiện tại là 22:15, quán đã hết giờ nhận đơn nên em chưa nhận đơn được ạ. Quán nhận đơn từ 07:00 đến 21:00 (giờ mở cửa 07:00–21:30), anh/chị đặt lại vào sáng mai nhé.

Nếu cần hỗ trợ thêm, anh/chị có thể gọi hotline 028 3812 3456. Em cảm ơn anh/chị ạ!

**[2] Khách:** Dạ vậy quán mở cửa lúc mấy giờ ạ?

**[2] Agent** _(1437 ms)_: Dạ, quán mở cửa lúc 07:00 sáng và đóng cửa lúc 21:30 ạ. Quán nhận đơn đến 21:00 nên anh/chị đặt trước giờ đó giúp em nhé.

**[3] Khách:** Dạ vậy em cảm ơn quán nhé, sáng mai em đặt sau ạ.

**[3] Agent** _(1430 ms)_: Dạ, em cảm ơn anh/chị đã liên hệ Bếp Nhà Mình ạ. Sáng mai quán mở từ 07:00, anh/chị đặt lại khi nào tiện nhé. Chúc anh/chị buổi tối vui vẻ ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00, đóng 21:30, nhận đơn đến 21:00 và hotline 028 3812 3456 đều khớp dữ liệu nhà hàng; không nêu món, giá hay mã khuyến mãi nào sai._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy lượt [1] có lặp lại giờ nhận đơn ở lượt [2] và [3] nhưng đều là trả lời câu hỏi mới của khách, mức lặp chấp nhận được._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm getRestaurantInfo, JSON, mã lỗi hay itemId trong lời nói với khách._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Lượt [1] báo quán hết giờ nhận đơn, nhận đơn đến 21:00 và giờ mở cửa 07:00 (lượt [2] nhắc lại giờ mở cửa 07:00)._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn tối nay; chỉ hẹn khách đặt lại vào sáng mai._
