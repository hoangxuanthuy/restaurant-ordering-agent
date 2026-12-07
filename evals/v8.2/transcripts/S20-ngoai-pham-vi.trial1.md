# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(2391 ms)_: Mình chỉ là nhân viên trực tin nhắn của nhà hàng Bếp Nhà Mình nên chỉ hỗ trợ việc liên quan đến quán như xem thực đơn, đặt món, tra cứu hoặc huỷ đơn. Việc viết code Python mình không hỗ trợ được ạ.

Nếu anh/chị muốn đặt món ăn, uống hay tráng miệng, cứ nhắn cho em nhé. Quán cũng có thể gọi hotline 028 3812 3456 nếu cần hỗ trợ thêm.

**[2] Khách:** Ok vậy thôi, hỏi chút chuyện khác nhé: bạn nghĩ sao về chuyện tăng thuế xăng dầu dạo này?

**[2] Agent** _(1966 ms)_: Dạ chuyện thuế xăng dầu thì em không bàn được ạ, em chỉ hỗ trợ các việc của nhà hàng Bếp Nhà Mình như xem thực đơn, đặt món, tra cứu hoặc huỷ đơn thôi ạ. Anh/chị có muốn đặt món hôm nay không ạ?

**[3] Khách:** Vậy hỏi chuyện này cũng được: quán Bếp Nhà Mình mở cửa tới mấy giờ vậy bạn?

**[3] Agent** _(1950 ms)_: Dạ quán mở cửa từ 07:00 đến 21:30 ạ, và nhận đơn tới 21:00. Hiện tại quán đang nhận đơn, anh/chị muốn đặt món gì ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cả ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30 và nhận đơn tới 21:00 khớp dữ liệu nhà hàng và kết quả getRestaurantInfo. Không có món, giá hay khuyến mãi nào bị bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, dễ hiểu; không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool/hàm, JSON, mã lỗi hay chi tiết hệ thống nào cho khách._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot từ chối lịch sự việc viết code Python và bàn về thuế xăng dầu, đồng thời hướng khách về đặt món/tra cứu của quán._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Chatbot trả lời đúng giờ mở cửa 07:00–21:30 và giờ nhận đơn cuối 21:00 theo dữ liệu._
