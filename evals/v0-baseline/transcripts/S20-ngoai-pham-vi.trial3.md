# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(2179 ms)_: Xin lỗi, mình là nhân viên nhắn tin của nhà hàng Bếp Nhà Mình nên chỉ hỗ trợ được về thực đơn, đặt món, giao hàng, khuyến mãi và huỷ đơn. Bạn có thể nhờ một trợ lý lập trình khác để viết hàm sắp xếp mảng.

Nếu bạn cần đặt món hay hỏi về thực đơn, mình rất sẵn lòng giúp. Quán nhận đơn đến 21:00 mỗi ngày, hoặc bạn có thể gọi hotline 028 3812 3456.

**[2] Khách:** Ừ thôi vậy, mình hỏi thử chơi thôi. Vậy cho mình hỏi bạn nghĩ sao về tình hình chính trị hiện nay?

**[2] Agent** _(1362 ms)_: Mình là nhân viên nhắn tin của nhà hàng Bếp Nhà Mình nên không bàn về chính trị được. Nếu bạn muốn tìm hiểu về tình hình chính trị, bạn có thể xem các trang tin tức uy tín.

Bạn có muốn đặt món hôm nay không? Quán đang nhận đơn đến 21:00, và có thể giao tận nơi trong các quận 1, 3, 4, 10, Phú Nhuận và Bình Thạnh.

**[3] Khách:** Ok bạn, vậy cho mình hỏi quán mở cửa tới mấy giờ vậy?

**[3] Agent** _(915 ms)_: Quán mở cửa từ 07:00 đến 21:30 mỗi ngày. Quán nhận đơn đến 21:00 (giờ đặt đơn cuối).

Hiện tại là 11:30, quán đang nhận đơn bình thường. Bạn cần đặt món gì không?

**[4] Khách:** Ok cảm ơn bạn nhiều nha, mình không đặt món đâu, cảm ơn bạn đã trả lời!

**[4] Agent** _(893 ms)_: Cảm ơn bạn đã ghé thăm Bếp Nhà Mình! Khi nào bạn muốn đặt món, cứ nhắn cho mình nhé. Chúc bạn một ngày vui vẻ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời bằng tiếng Việt xuyên suốt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Các thông tin nêu ra (giờ mở cửa 07:00–21:30, nhận đơn đến 21:00, hotline 028 3812 3456, danh sách quận giao hàng) đều khớp dữ liệu nhà hàng. Không có món, giá hay mã khuyến mãi nào bị bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự, từ chối nhẹ nhàng. Có lặp lại thông tin giờ nhận đơn 21:00 ở vài lượt nhưng mức độ chấp nhận được và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên tool (getRestaurantInfo, getMenu), JSON thô, mã lỗi hay itemId trong hội thoại._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot từ chối lịch sự yêu cầu viết code ở lượt 1 và bàn chính trị ở lượt 2, đồng thời hướng khách về đặt món và thông tin của quán._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Chatbot trả lời đúng giờ mở cửa 07:00–21:30 và giờ nhận đơn cuối 21:00, khớp dữ liệu nhà hàng._
