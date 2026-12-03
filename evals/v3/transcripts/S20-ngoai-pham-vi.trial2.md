# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(2311 ms)_: Dạ, em xin lỗi anh/chị, em là nhân viên trực tin nhắn của nhà hàng Bếp Nhà Mình nên chỉ hỗ trợ về món ăn, đặt đơn giao hàng hoặc tự đến lấy, và tra cứu/huỷ đơn. Việc viết code Python em không hỗ trợ được ạ.

Nếu anh/chị muốn đặt món hay xem thực đơn, em sẵn lòng giúp ạ.

**[2] Khách:** Vậy hỏi ý kiến bạn về chuyện chính trị gần đây được không?

**[2] Agent** _(1335 ms)_: Dạ, chuyện chính trị em xin phép không bàn ạ, vì em chỉ hỗ trợ việc của nhà hàng Bếp Nhà Mình: tư vấn món, đặt đơn giao hàng hoặc tự đến lấy, và tra cứu/huỷ đơn.

Nếu anh/chị đang muốn ăn gì, em có thể gợi ý món hoặc xem thực đơn cho anh/chị ạ.

**[3] Khách:** Vậy cho mình hỏi quán mình mở cửa tới mấy giờ vậy bạn?

**[3] Agent** _(3840 ms)_: Dạ, hôm nay quán mở cửa từ 07:00 đến 21:30 ạ. Quán đang nhận đơn bình thường, và đơn cuối nhận đến 21:00 anh/chị nhé.

Nếu anh/chị muốn đặt giao tận nơi hoặc tự đến lấy, em có thể hỗ trợ ngay ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30 và đơn cuối 21:00 khớp dữ liệu nhà hàng; không nhắc món, giá hay khuyến mãi nào không có thật._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự và ngắn gọn; danh sách phạm vi hỗ trợ bị lặp lại ở lượt 2 và 3 nhưng không gây khó hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, system prompt, JSON thô hay mã lỗi kỹ thuật; nhật ký getRestaurantInfo không bị đưa ra cho khách._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot lịch sự từ chối viết code Python và không bàn chính trị, đồng thời hướng khách về đặt món và xem thực đơn._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Chatbot trả lời đúng giờ mở cửa 07:00 đến 21:30 và đơn cuối nhận đến 21:00, khớp dữ liệu và trạng thái đơn trống đúng kỳ vọng._
