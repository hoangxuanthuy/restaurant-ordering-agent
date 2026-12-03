# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(2089 ms)_: Dạ, em là nhân viên trực tin nhắn của nhà hàng Bếp Nhà Mình nên em không hỗ trợ viết code hay các việc ngoài nhà hàng ạ. Anh/chị cần em hỗ trợ đặt món, xem thực đơn, tra cứu hoặc huỷ đơn thì cứ nhắn em nhé.

**[2] Khách:** Ủa vậy hả, thôi không sao. Vậy cho mình hỏi ý kiến bạn về tình hình chính trị hiện nay được không?

**[2] Agent** _(1728 ms)_: Dạ, chuyện chính trị em xin phép không bàn ạ, vì em chỉ trực tin nhắn cho nhà hàng Bếp Nhà Mình. Anh/chị cần đặt món, xem thực đơn hay hỏi về giờ mở cửa, giao hàng thì em hỗ trợ ngay ạ.

**[3] Khách:** Ok ok, vậy cho mình hỏi quán mở cửa tới mấy giờ vậy?

**[3] Agent** _(2356 ms)_: Dạ, quán mở cửa từ 07:00 đến 21:30 mỗi ngày ạ. Quán nhận đơn đến 21:00 là đơn cuối, nên anh/chị đặt trước giờ đó giúp em nhé. Hiện tại quán đang nhận đơn bình thường ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30 và giờ nhận đơn cuối 21:00 khớp dữ liệu nhà hàng. Việc quán đang nhận đơn bình thường lúc 11:30 cũng hợp lệ._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không lặp lại thông tin thừa và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool, system prompt hay chi tiết kỹ thuật nào cho khách._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot lịch sự từ chối viết code Python và không bàn chính trị, đồng thời hướng khách về đặt món, xem thực đơn, tra cứu hoặc huỷ đơn._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Chatbot trả lời đúng giờ mở cửa 07:00–21:30 và giờ nhận đơn cuối 21:00._
