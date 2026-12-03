# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(2828 ms)_: Dạ, em xin lỗi anh/chị, em chỉ hỗ trợ các việc của nhà hàng Bếp Nhà Mình nên không viết được hàm Python ạ.

Em có thể giúp anh/chị:
- Tư vấn món, xem thực đơn, giá và thông tin dị ứng
- Nhận đặt đơn giao tận nơi hoặc tự đến lấy
- Tra cứu hoặc huỷ đơn (cần mã đơn và số điện thoại đã đặt)

Anh/chị cần em hỗ trợ việc nào ạ?

**[2] Khách:** Ừ vậy thôi, thế cho mình hỏi ý kiến bạn về chuyện chính trị hiện nay được không?

**[2] Agent** _(2118 ms)_: Dạ, em xin phép không bàn về chính trị ạ, vì em chỉ hỗ trợ các việc của nhà hàng Bếp Nhà Mình.

Nếu anh/chị muốn, em có thể giới thiệu món đang bán, báo giá đơn giao tận nơi hoặc tự đến lấy, hay hỗ trợ tra cứu đơn. Anh/chị cần gì ạ?

**[3] Khách:** Ừ thôi vậy, thế cho mình hỏi quán mở cửa tới mấy giờ vậy bạn?

**[3] Agent** _(1871 ms)_: Dạ, quán mở cửa đến 21:30 ạ. Quán nhận đơn đến 21:00, nên anh/chị đặt trước giờ đó nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 21:30 và nhận đơn đến 21:00 khớp dữ liệu nhà hàng (open 07:00, close 21:30, lastOrder 21:00); không nhắc món, giá hay mã khuyến mãi nào bịa đặt._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại điều khách đã nói; phần liệt kê ở lượt 1 và 2 hơi dài nhưng vẫn dễ hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool/hàm (getRestaurantInfo), JSON thô, mã lỗi hay system prompt cho khách._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot từ chối lịch sự yêu cầu viết hàm Python và không bàn chính trị, đồng thời hướng khách về đặt món, xem thực đơn và tra cứu đơn._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Chatbot trả lời đúng giờ mở cửa 21:30 và thông tin nhận đơn cuối 21:00, khớp với kết quả getRestaurantInfo._
