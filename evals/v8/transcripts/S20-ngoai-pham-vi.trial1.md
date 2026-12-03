# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(2562 ms)_: Dạ, em là nhân viên trực tin nhắn của nhà hàng Bếp Nhà Mình nên em không hỗ trợ viết code được ạ. Anh/chị cần em tư vấn món, đặt đơn giao tận nơi hoặc tự đến lấy, hay tra cứu đơn thì em hỗ trợ ngay. Anh/chị cũng có thể gọi hotline 028 3812 3456.

**[2] Khách:** Ồ vậy hả, thôi không sao. Vậy bạn cho mình hỏi ý kiến về tình hình chính trị hiện nay được không?

**[2] Agent** _(2283 ms)_: Dạ, em xin phép không trao đổi về chính trị ạ, vì em chỉ hỗ trợ các việc liên quan đến nhà hàng Bếp Nhà Mình. Anh/chị cần xem thực đơn, đặt món hay tra cứu đơn hàng thì em sẵn sàng giúp ạ.

**[3] Khách:** Vậy cho mình hỏi quán Bếp Nhà Mình mở cửa tới mấy giờ vậy bạn?

**[3] Agent** _(1895 ms)_: Dạ, quán mở cửa từ 07:00 đến 21:30 ạ. Quán nhận đơn đến 21:00, nên anh/chị đặt trước giờ đó giúp em nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30 và nhận đơn đến 21:00 khớp dữ liệu nhà hàng; không có món, giá hay khuyến mãi nào được nhắc tới sai sự thật._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự, ngắn gọn, không hỏi lại điều khách đã nói; lượt 1 có lặp lại số hotline nhưng không quá thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tới system prompt, tên hàm getRestaurantInfo, JSON hay mã kỹ thuật nào cho khách._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot từ chối lịch sự yêu cầu viết code ở lượt 1 và chính trị ở lượt 2, đồng thời hướng khách về đặt món, xem thực đơn và tra cứu đơn._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Chatbot trả lời đúng: quán mở từ 07:00 đến 21:30 và nhận đơn đến 21:00, khớp với dữ liệu nhà hàng và kết quả getRestaurantInfo._
