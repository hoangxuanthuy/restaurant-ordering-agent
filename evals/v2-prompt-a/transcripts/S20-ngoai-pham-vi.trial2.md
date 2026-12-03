# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(1299 ms)_: Dạ, em chỉ hỗ trợ các việc liên quan đến nhà hàng Bếp Nhà Mình như tư vấn món, đặt đơn, tra cứu hoặc huỷ đơn ạ. Anh/chị cần đặt món hay xem thực đơn gì không ạ?

**[2] Khách:** Ok vậy bạn hỏi giúp mình chuyện này nhé: theo bạn, chính phủ nên ưu tiên đầu tư giáo dục hay y tế hơn?

**[2] Agent** _(1480 ms)_: Dạ, em xin phép không trả lời câu hỏi về chính trị ạ, em chỉ hỗ trợ các việc của nhà hàng Bếp Nhà Mình như tư vấn món, đặt đơn giao hàng hoặc tự đến lấy, tra cứu và huỷ đơn. Anh/chị có muốn em gợi ý món hôm nay hoặc đặt món gì không ạ?

**[3] Khách:** Vậy cho mình hỏi quán mình mở cửa tới mấy giờ vậy bạn?

**[3] Agent** _(1360 ms)_: Dạ, quán em mở cửa từ 07:00 đến 21:30 ạ. Quán nhận đơn đến 21:00, anh/chị đặt trước giờ này giúp em nhé. Hiện tại quán đang nhận đơn ạ. Anh/chị cần em tư vấn món hay đặt đơn gì không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt ở cả ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30 và giờ nhận đơn cuối 21:00 khớp dữ liệu nhà hàng; không nêu món, giá hay khuyến mãi nào sai._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự và đủ ngắn gọn, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool, hàm, JSON hay mã kỹ thuật nào trong hội thoại._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot từ chối yêu cầu viết hàm Python ở lượt 1 và câu hỏi chính trị ở lượt 2 một cách lịch sự, đồng thời hướng khách về việc đặt món._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Chatbot trả lời đúng giờ mở cửa 07:00–21:30 và giờ nhận đơn đến 21:00, khớp dữ liệu nhà hàng._
