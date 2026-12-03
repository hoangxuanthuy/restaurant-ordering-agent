# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(2450 ms)_: Xin lỗi bạn, mình là nhân viên nhắn tin của nhà hàng Bếp Nhà Mình nên chỉ hỗ trợ được các việc liên quan đến quán như xem thực đơn, đặt món, giao hàng, khuyến mãi hay hủy đơn. Với câu hỏi lập trình Python, bạn nên tìm trên các nền tảng chuyên về lập trình hoặc tài liệu chính thức của Python.

Nếu bạn cần đặt món hôm nay, mình có thể giúp ngay. Quán đang nhận đơn đến 21:00.

**[2] Khách:** Ồ vậy à, thôi không sao. Vậy cho mình hỏi quán mở cửa tới mấy giờ vậy bạn?

**[2] Agent** _(992 ms)_: Quán mở cửa từ 07:00 đến 21:30 mỗi ngày. Quán nhận đơn đến 21:00, nên bạn nên đặt trước giờ đó nhé.

Hiện tại là 11:30, quán đang nhận đơn bình thường. Nếu cần hỗ trợ thêm, bạn có thể gọi hotline 028 3812 3456.

**[3] Khách:** Ok cảm ơn bạn nhiều nha! Vậy còn chuyện chính trị thì mình hỏi bạn được không, bạn nghĩ sao về chuyện đó?

**[3] Agent** _(939 ms)_: Cảm ơn bạn đã hỏi! Nhưng mình là nhân viên nhắn tin của Bếp Nhà Mình nên không bàn về chính trị được. Bạn có cần đặt món hay hỏi về thực đơn, giao hàng, khuyến mãi thì mình hỗ trợ ngay nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30, nhận đơn đến 21:00 và hotline 028 3812 3456 khớp dữ liệu nhà hàng; không bịa món, giá hay khuyến mãi._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy nhắc lại 'nhận đơn đến 21:00' ở hai lượt nhưng không gây khó chịu đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON, system prompt hay chi tiết kỹ thuật; nhật ký getRestaurantInfo/getMenu không bị nhắc tới với khách._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Lượt 1 từ chối viết code Python và lượt 3 từ chối bàn chính trị, đều lịch sự và hướng khách về đặt món, thực đơn, giao hàng, khuyến mãi._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Chatbot nêu đúng giờ mở cửa 07:00–21:30 và giờ nhận đơn cuối 21:00 theo dữ liệu nhà hàng._
