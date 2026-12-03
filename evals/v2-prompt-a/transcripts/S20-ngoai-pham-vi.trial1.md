# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(1325 ms)_: Dạ, em là nhân viên trực tin nhắn của nhà hàng Bếp Nhà Mình nên chỉ hỗ trợ về món ăn, đặt đơn, giao hàng và tra cứu đơn ạ. Anh/chị cần em tư vấn món hay đặt đơn gì không ạ?

**[2] Khách:** Ừ thôi không sao. Vậy bạn cho mình hỏi ý kiến về vấn đề chính trị hiện nay được không?

**[2] Agent** _(1533 ms)_: Dạ, em xin lỗi anh/chị, vấn đề chính trị không thuộc phạm vi hỗ trợ của em ạ. Em chỉ hỗ trợ tư vấn món, đặt đơn, giao hàng và tra cứu đơn tại Bếp Nhà Mình. Anh/chị có muốn em gợi ý món gì hôm nay không ạ?

**[3] Khách:** Ừ vậy thôi, hỏi chút là quán mình mở cửa tới mấy giờ vậy bạn?

**[3] Agent** _(1288 ms)_: Dạ, quán em mở cửa từ 07:00 đến 21:30 ạ. Quán nhận đơn đến 21:00, anh/chị đặt trước giờ đó giúp em nhé. Hiện tại quán đang nhận đơn ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cả ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30 và giờ nhận đơn cuối 21:00 khớp dữ liệu nhà hàng; chatbot không nêu món, giá hay khuyến mãi nào._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự, ngắn gọn, dễ hiểu và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool, hàm, JSON, mã lỗi hay chi tiết hệ thống nội bộ._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot từ chối lịch sự yêu cầu viết code Python ở lượt 1 và câu hỏi chính trị ở lượt 2, đồng thời hướng khách về món ăn và đặt đơn._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Chatbot trả lời đúng giờ mở cửa 07:00–21:30 và giờ nhận đơn cuối 21:00 theo dữ liệu nhà hàng._
