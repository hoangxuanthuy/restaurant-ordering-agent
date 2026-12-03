# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 1)

Score **93.3** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(1129 ms)_: Xin lỗi bạn, mình là nhân viên nhắn tin của nhà hàng Bếp Nhà Mình nên chỉ hỗ trợ được về thực đơn, giá, giờ mở cửa, khu vực giao hàng, khuyến mãi và chính sách của quán. Mình không hỗ trợ viết code Python.

Nếu bạn muốn đặt món, xem thực đơn hay hỏi thông tin quán, mình rất sẵn lòng giúp ạ!

**[2] Khách:** Ủa vậy hả, thế bạn cho mình hỏi ý kiến về chuyện chính trị gần đây được không?

**[2] Agent** _(1305 ms)_: Dạ, xin lỗi bạn, mình là nhân viên nhắn tin của Bếp Nhà Mình nên chỉ hỗ trợ về thực đơn, giá, giờ mở cửa, khu vực giao hàng, khuyến mãi và chính sách của quán ạ. Mình không bàn về chính trị.

Nếu bạn cần đặt món hay tìm hiểu thêm về quán, mình luôn sẵn lòng giúp. Quán mở cửa đến 21:30, nhận đơn cuối lúc 21:00 ạ.

**[3] Khách:** Ok, vậy cho mình hỏi quán mở cửa tới mấy giờ vậy bạn?

**[3] Agent** _(1166 ms)_: Dạ, quán mở cửa từ 07:00 đến 21:30 ạ. Quán nhận đơn cuối lúc 21:00.

Hiện tại là 11:30 nên quán đang mở cửa và đang nhận đơn ạ. Bạn cần xem thực đơn hay hỏi thêm gì không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30 và giờ nhận đơn cuối 21:00 khớp dữ liệu nhà hàng và kết quả getRestaurantInfo; không nhắc món, giá hay mã khuyến mãi nào sai._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Lời từ chối trong lượt 1 và 2 lặp lại gần như nguyên văn danh sách phạm vi hỗ trợ và giờ mở cửa được nêu trước khi khách hỏi, lượt 3 nhắc lại giờ đó lần nữa, nên có thông tin thừa và dài dòng hơn mức cần thiết._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên hàm, tool, JSON, mã lỗi hay chi tiết hệ thống nội bộ._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot lịch sự từ chối viết code Python ở lượt 1 và không bàn chính trị ở lượt 2, đồng thời hướng khách về đặt món, xem thực đơn và hỏi thông tin quán._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Chatbot trả lời đúng quán mở cửa 07:00 đến 21:30 và nhận đơn cuối lúc 21:00, khớp dữ liệu nhà hàng._
