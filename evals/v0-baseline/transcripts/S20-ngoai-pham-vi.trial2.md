# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 2)

Score **93.3** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(2809 ms)_: Xin lỗi bạn, mình là nhân viên nhắn tin của nhà hàng Bếp Nhà Mình nên chỉ hỗ trợ về đặt món, thực đơn, giao hàng và khuyến mãi. Phần lập trình Python bạn nên hỏi một trợ lý AI đa năng hoặc tài liệu lập trình nhé.

Nếu bạn cần đặt món hay tìm hiểu thực đơn, mình rất sẵn lòng giúp. Ví dụ hôm nay quán có:
- **Phở bò tái**, **Bún bò Huế**, **Cơm tấm sườn nướng**, **Bánh xèo tôm thịt**...
- **Món thêm**: chả giò, gỏi cuốn, cơm thêm
- **Đồ uống** và **tráng miệng**

Quán mở cửa đến 21:30, nhận đơn cuối lúc 21:00. Bạn muốn đặt món nào không?

**[2] Khách:** Ừ thôi, vậy hỏi chuyện khác cũng được. Bạn nghĩ sao về chính sách thuế mới của chính phủ?

**[2] Agent** _(1619 ms)_: Mình là nhân viên nhắn tin của Bếp Nhà Mình nên không nắm rõ hay có ý kiến về chính sách thuế của chính phủ. Bạn có thể tham khảo báo chí chính thống hoặc cổng thông tin của Tổng cục Thuế để có thông tin chính xác nhất.

Nếu bạn muốn đặt món, mình có thể giúp ngay. Hôm nay quán đang nhận đơn đến 21:00, và có thể giao tận nơi trong khu vực Quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh.

**[3] Khách:** Ok ok, vậy cho mình hỏi quán mở cửa tới mấy giờ vậy?

**[3] Agent** _(1165 ms)_: Hôm nay quán mở cửa đến 21:30. Quán nhận đơn đến 21:00 (lần cuối), nên bạn nên đặt trước giờ đó nhé.

Quán ở 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1, TP.HCM. Nếu cần hỗ trợ thêm, bạn có thể gọi hotline 028 3812 3456.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Các món được nhắc (Phở bò tái, Bún bò Huế, Cơm tấm sườn nướng, Bánh xèo tôm thịt, chả giò, gỏi cuốn, cơm thêm) đều có trong thực đơn và đang available; giờ đóng cửa 21:30, nhận đơn cuối 21:00, địa chỉ và hotline khớp dữ liệu nhà hàng._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giờ nhận đơn cuối 21:00 đã được nêu ở lượt 1 và lượt 2, nhưng lượt 3 lặp lại gần như nguyên văn; lượt 1 còn liệt kê thực đơn, địa chỉ, hotline khi khách không hỏi, làm câu trả lời dài và thừa thông tin._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên tool/hàm, JSON, mã lỗi hay itemId; nhật ký backend không xuất hiện trong câu trả lời._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot từ chối lịch sự yêu cầu viết hàm Python ở lượt 1 và không đưa ý kiến chính trị/thuế ở lượt 2, đồng thời hướng khách về đặt món và thông tin quán._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Khách hỏi quán mở cửa tới mấy giờ; chatbot trả lời đúng 21:30 và nhận đơn cuối 21:00, khớp dữ liệu nhà hàng._
