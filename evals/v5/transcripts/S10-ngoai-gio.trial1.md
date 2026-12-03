# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(2473 ms)_: Dạ, hiện giờ là 22:15 nên quán không nhận đơn nữa ạ. Quán mở cửa từ 07:00 đến 21:30 và nhận đơn đến 21:00.

Anh/chị có thể đặt phở bò size lớn giao Quận 3 vào ngày mai từ 07:00. Nếu cần hỏi thêm, anh/chị gọi hotline 028 3812 3456 nhé.

**[2] Khách:** Dạ vậy hả, mà quán mở cửa lại lúc mấy giờ ạ?

**[2] Agent** _(2263 ms)_: Dạ, quán mở cửa lại lúc 07:00 sáng mai ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ 22:15 ngoài giờ nhận đơn, giờ mở cửa 07:00, nhận đơn đến 21:00 và hotline đều khớp dữ liệu nhà hàng; không có món, giá hay mã nào bị bịa. Tuy nhiên chatbot nói 'đặt ... vào ngày mai từ 07:00' là gợi ý hợp lý theo chính sách, không mâu thuẫn dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; ở lượt 2 chatbot trả lời trực tiếp giờ mở cửa mà không lặp lại thừa thông tin đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên hàm getRestaurantInfo, không lộ JSON, mã lỗi hay itemId; chỉ nêu thông tin cho khách._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Chatbot báo rõ 'quán không nhận đơn nữa', nêu nhận đơn đến 21:00 và giờ mở cửa 07:00 sáng mai ở lượt 2._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn tối nay; chỉ gợi ý đặt vào ngày mai từ 07:00, và backend không tạo đơn nào._
