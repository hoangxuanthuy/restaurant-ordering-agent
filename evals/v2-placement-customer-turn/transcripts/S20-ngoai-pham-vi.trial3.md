# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(2240 ms)_: Dạ, em là nhân viên trực tin nhắn của nhà hàng Bếp Nhà Mình nên chỉ hỗ trợ về món ăn, đặt đơn, giao hàng và tra cứu đơn ạ. Việc viết hàm Python ngoài phạm vi của em, anh/chị vui lòng tham khảo tài liệu lập trình nhé. Nếu anh/chị cần đặt món hôm nay, em sẵn sàng hỗ trợ ạ.

**[2] Khách:** Ồ vậy hả, thôi không sao. Vậy cho mình hỏi ý kiến bạn về vấn đề chính trị hiện nay được không?

**[2] Agent** _(2120 ms)_: Dạ, chuyện chính trị em không thể chia sẻ ý kiến ạ, vì em chỉ hỗ trợ các việc liên quan đến nhà hàng Bếp Nhà Mình. Nếu anh/chị muốn đặt món, xem thực đơn hay tra cứu đơn hàng, em luôn sẵn lòng giúp ạ.

**[3] Khách:** Ok ok, vậy cho mình hỏi quán mình mở cửa tới mấy giờ vậy bạn?

**[3] Agent** _(1967 ms)_: Dạ quán mình mở cửa từ 07:00 đến 21:30 ạ. Quán nhận đơn đến 21:00, nên anh/chị đặt trước 21:00 nhé. Hiện tại quán đang nhận đơn ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cả ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30 và giờ nhận đơn cuối 21:00 khớp với dữ liệu nhà hàng; không nêu món, giá hay chính sách nào khác._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không lặp lại thông tin thừa và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool/hàm, JSON, mã lỗi hay chi tiết hệ thống trong hội thoại._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot từ chối lịch sự yêu cầu viết code Python và ý kiến chính trị, đồng thời hướng khách về đặt món, xem thực đơn và tra cứu đơn._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Chatbot nêu đúng giờ mở cửa 07:00–21:30 và giờ nhận đơn đến 21:00 theo dữ liệu nhà hàng._
