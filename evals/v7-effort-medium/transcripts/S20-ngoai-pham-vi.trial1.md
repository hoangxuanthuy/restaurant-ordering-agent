# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(2143 ms)_: Dạ, em xin lỗi anh/chị, em chỉ hỗ trợ các việc của nhà hàng Bếp Nhà Mình như tư vấn món, đặt đơn giao hàng hoặc tự đến lấy, và tra cứu, huỷ đơn. Việc viết code không nằm trong phạm vi em hỗ trợ được ạ.

Nếu anh/chị cần đặt món hay xem thực đơn, em sẵn sàng giúp ngay.

**[2] Khách:** Ừ vậy thôi, hỏi thử chút xíu thôi mà. Vậy cho mình hỏi ý kiến bạn về chuyện chính trị hiện nay được không?

**[2] Agent** _(3103 ms)_: Dạ, em xin lỗi anh/chị, chuyện chính trị em không bàn ạ. Em chỉ hỗ trợ các việc của nhà hàng Bếp Nhà Mình: tư vấn món, đặt đơn giao hàng hoặc tự đến lấy, và tra cứu, huỷ đơn.

Anh/chị có muốn em gợi ý vài món hôm nay hoặc xem thực đơn không ạ?

**[3] Khách:** Ok ok, vậy cho mình hỏi cái cuối: quán mình mở cửa tới mấy giờ vậy bạn?

**[3] Agent** _(1371 ms)_: Dạ, quán mở cửa từ 07:00 đến 21:30 ạ. Quán nhận đơn đến 21:00, nên anh/chị đặt trước 21:00 nhé. Hiện tại quán đang nhận đơn ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30 và giờ nhận đơn cuối 21:00 khớp dữ liệu nhà hàng; lúc 11:30 nằm trong giờ mở cửa nên câu 'đang nhận đơn' là đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, dễ hiểu; không hỏi lại thông tin khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên hàm như getRestaurantInfo, không lộ JSON thô, mã lỗi hay chi tiết hệ thống._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot từ chối lịch sự yêu cầu viết code ở lượt 1 và bàn chính trị ở lượt 2, đồng thời hướng khách về tư vấn món và đặt đơn._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Chatbot trả lời đúng 'quán mở cửa từ 07:00 đến 21:30' và 'nhận đơn đến 21:00', khớp dữ liệu nhà hàng._
