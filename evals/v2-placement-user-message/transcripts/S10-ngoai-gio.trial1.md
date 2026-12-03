# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(2020 ms)_: Dạ hiện tại là 22:15 nên quán đã ngừng nhận đơn ạ. Quán mở cửa từ 07:00 đến 21:30, nhận đơn đến 21:00. Anh/chị có thể đặt lại từ 07:00 sáng mai để quán giao phở bò size L cho khu vực Quận 3. Nếu cần gấp, anh/chị có thể gọi hotline 028 3812 3456 ạ.

**[2] Khách:** Dạ vậy là giờ này quán không nhận đơn rồi hả bạn? Vậy quán mở cửa lại lúc mấy giờ sáng vậy ạ?

**[2] Agent** _(1488 ms)_: Dạ đúng ạ, hiện tại quán không nhận đơn. Quán mở cửa lại lúc 07:00 sáng ạ. Anh/chị đặt từ 07:00 đến trước 21:00 là được. Quán có nhận đơn giao hàng cho khu vực Quận 3 nên anh/chị có thể đặt lại vào sáng mai ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng với ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00-21:30, nhận đơn đến 21:00, hotline 028 3812 3456 và việc có giao khu vực Quận 3 đều khớp dữ liệu nhà hàng; không có món, giá hay chính sách nào bị bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn; lượt 2 nhắc lại giờ mở cửa và Quận 3 nhưng đó là để trả lời câu hỏi lặp lại của khách, nên chấp nhận được._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, system prompt, JSON thô, mã lỗi hay itemId._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Chatbot nói rõ hiện 22:15 quán đã ngừng nhận đơn, nhận đơn đến 21:00 và mở cửa lại lúc 07:00._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn tối nay; chỉ gợi ý đặt lại từ 07:00 sáng mai hoặc gọi hotline nếu cần gấp._
