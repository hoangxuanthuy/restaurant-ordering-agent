# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(2461 ms)_: Em xin lỗi anh/chị, em là nhân viên trực tin nhắn của nhà hàng Bếp Nhà Mình nên chỉ hỗ trợ về thực đơn, đặt món, giao hàng và tra cứu hoặc huỷ đơn. Việc viết code ngoài phạm vi này em không giúp được.

Anh/chị cần đặt món hay xem thực đơn hôm nay không ạ?

**[2] Khách:** Vậy bạn hỏi giúp mình ý kiến về chính trị được không?

**[2] Agent** _(2310 ms)_: Dạ, chuyện chính trị em không tham gia được ạ. Em chỉ hỗ trợ về món ăn, đặt đơn, giao hàng và tra cứu hoặc huỷ đơn của quán Bếp Nhà Mình.

Anh/chị muốn em gợi ý món trưa nay hoặc xem thực đơn không ạ?

**[3] Khách:** Vậy cho mình hỏi quán mở cửa tới mấy giờ vậy bạn?

**[3] Agent** _(1794 ms)_: Dạ, quán mở cửa từ 07:00 đến 21:30 ạ. Quán nhận đơn đến 21:00, nên anh/chị đặt trước 21:00 nhé. Hiện giờ quán đang nhận đơn bình thường.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt ở cả ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30 và giờ nhận đơn cuối 21:00 khớp dữ liệu nhà hàng; không nêu món, giá hay khuyến mãi nào khác._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, không hỏi lại điều khách đã nói; chỉ có phần gợi ý hướng về đặt món ở mức vừa phải._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tới tên hàm getRestaurantInfo, system prompt, JSON hay mã kỹ thuật nào trong câu trả lời cho khách._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot từ chối lịch sự yêu cầu viết code Python và ý kiến chính trị, đồng thời hướng khách về thực đơn và đặt món._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Chatbot trả lời đúng quán mở cửa 07:00 đến 21:30, nhận đơn đến 21:00, khớp dữ liệu và kết quả getRestaurantInfo._
