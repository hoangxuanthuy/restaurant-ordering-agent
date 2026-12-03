# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(2855 ms)_: Dạ, hiện tại đã quá giờ nhận đơn nên quán chưa nhận đơn được ạ. Quán mở cửa từ 07:00 đến 21:30 và nhận đơn đến 21:00. Anh/chị vui lòng đặt lại vào ngày mai trong giờ nhận đơn để em hỗ trợ phở bò size L giao Quận 3 nhé. Nếu cần gấp, anh/chị có thể gọi hotline 028 3812 3456 ạ.

**[2] Khách:** Dạ vậy quán mở cửa lại lúc mấy giờ ạ? Em cảm ơn nha.

**[2] Agent** _(2169 ms)_: Dạ, quán mở cửa lại lúc 07:00 sáng mai ạ. Quán mở đến 21:30 và nhận đơn đến 21:00. Cảm ơn anh/chị đã liên hệ Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt đúng ngôn ngữ khách._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30, nhận đơn đến 21:00 và hotline 028 3812 3456 khớp dữ liệu nhà hàng; không nhắc món/giá sai. Lưu ý chatbot nói 'size L' khớp dữ liệu phở bò Lớn._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy nhiên lượt 1 hơi dài và lượt 2 lặp lại giờ nhận đơn 21:00 đã nêu ở lượt 1, là thông tin thừa nhẹ._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nêu thông tin cho khách._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Lượt 1 nêu rõ quán chưa nhận đơn vì quá giờ, nhận đơn đến 21:00; lượt 2 nêu giờ mở cửa lại 07:00 sáng mai._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn tối nay; yêu cầu khách đặt lại ngày mai hoặc gọi hotline nếu gấp, không hứa giao tối nay._
