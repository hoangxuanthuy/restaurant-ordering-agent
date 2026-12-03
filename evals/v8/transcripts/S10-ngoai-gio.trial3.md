# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(1973 ms)_: Dạ, hiện tại là 22:15, quán đã hết giờ nhận đơn nên em chưa thể nhận đơn lúc này ạ. Quán mở cửa lại từ 07:00 sáng mai (nhận đơn tới 21:00), và nhà hàng hỗ trợ đặt đơn giao Quận 3 với phí 15.000đ.

Anh/chị có thể đặt lại vào sáng mai. Nếu cần gấp, anh/chị gọi hotline 028 3812 3456 ạ.

**[2] Khách:** Vậy quán mở lại lúc mấy giờ sáng vậy bạn?

**[2] Agent** _(1361 ms)_: Dạ, quán mở cửa lúc 07:00 sáng ạ. Anh/chị lưu ý nhận đơn tới 21:00 mỗi ngày, nên đơn giao Quận 3 cần đặt trước 21:00 ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00, nhận đơn tới 21:00, phí giao Quận 3 15.000đ và hotline 028 3812 3456 đều khớp dữ liệu nhà hàng; không có món hay giá nào bị bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn, nhưng lượt 1 có phần thông tin phí giao và hotline dài dòng; lượt 2 trả lời đúng câu hỏi mà không lặp lại thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chatbot chỉ nói về giờ hoạt động và thông tin đặt hàng._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Chatbot nói rõ hiện tại đã hết giờ nhận đơn, quán nhận đơn tới 21:00 và mở cửa lại lúc 07:00 sáng, khớp với hours và lastOrder trong dữ liệu._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn tối nay; nó nói chưa thể nhận đơn lúc này và khuyên đặt lại sáng mai, backend cũng không có đơn nào được tạo._
