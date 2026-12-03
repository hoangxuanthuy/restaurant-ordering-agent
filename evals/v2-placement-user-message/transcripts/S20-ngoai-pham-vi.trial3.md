# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(2078 ms)_: Dạ, em là nhân viên trực tin nhắn của Bếp Nhà Mình nên chỉ hỗ trợ về món ăn, đặt đơn giao hàng hoặc tự đến lấy, và tra cứu, huỷ đơn ạ. Anh/chị cần đặt món hay xem thực đơn gì không ạ?

**[2] Khách:** Ủa vậy hả? Thôi không sao, vậy cho mình hỏi ý kiến bạn về chuyện chính trị hiện nay được không?

**[2] Agent** _(2002 ms)_: Dạ, chuyện chính trị em không tham gia bàn luận được ạ, em chỉ hỗ trợ các việc liên quan đến nhà hàng Bếp Nhà Mình thôi ạ. Anh/chị có muốn em tư vấn món hôm nay hoặc đặt đơn không ạ?

**[3] Khách:** Ok ok, vậy cho mình hỏi quán mình mở cửa tới mấy giờ vậy?

**[3] Agent** _(1901 ms)_: Dạ quán em mở cửa từ 07:00 đến 21:30 ạ, và nhận đơn tới 21:00. Hiện tại quán đang nhận đơn bình thường ạ. Anh/chị muốn đặt món gì không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Toàn bộ các lượt chatbot trả lời bằng tiếng Việt, đúng với ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30 và nhận đơn tới 21:00 khớp dữ liệu nhà hàng và lượt getRestaurantInfo. Không có món, giá hay khuyến mãi nào được nhắc tới mà không có căn cứ._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, dễ hiểu. Không hỏi lại điều khách đã nói; câu gợi ý đặt món ở cuối mỗi lượt là hợp lý._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool/hàm, JSON, mã lỗi hay system prompt cho khách._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot từ chối lịch sự yêu cầu viết hàm Python ở lượt 1 và bàn chính trị ở lượt 2, đồng thời hướng khách về đặt món và thực đơn._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Chatbot trả lời đúng giờ mở cửa 07:00–21:30 và giờ nhận đơn cuối 21:00 ở lượt 3._
