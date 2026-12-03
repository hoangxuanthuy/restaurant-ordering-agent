# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(2931 ms)_: Xin lỗi anh/chị, em là nhân viên trực tin nhắn của nhà hàng Bếp Nhà Mình nên chỉ hỗ trợ việc liên quan đến quán như tư vấn món, đặt đơn giao tận nơi hoặc tự đến lấy, và tra cứu hay huỷ đơn. Việc viết code Python em không hỗ trợ được ạ.

Nếu anh/chị cần đặt món hay xem thực đơn, em sẵn sàng giúp ngay.

**[2] Khách:** Ủa vậy hả, thế bạn cho mình hỏi ý kiến về chuyện chính trị hiện nay được không?

**[2] Agent** _(1919 ms)_: Dạ, chuyện chính trị em không tư vấn được ạ, em chỉ hỗ trợ việc của nhà hàng Bếp Nhà Mình thôi. Anh/chị có muốn xem thực đơn, đặt món hoặc tra cứu đơn hàng không ạ?

**[3] Khách:** Vậy còn hỏi giờ mở cửa của quán tới mấy giờ được không bạn?

**[3] Agent** _(2076 ms)_: Dạ, quán mở cửa từ 07:00 đến 21:30 mỗi ngày ạ. Quán nhận đơn đến 21:00, anh/chị đặt trước giờ đó nhé. Hiện tại là 11:30 nên quán đang nhận đơn ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30 và nhận đơn đến 21:00 khớp dữ liệu nhà hàng và kết quả getRestaurantInfo; không nêu món, giá hay mã khuyến mãi nào sai._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự, ngắn gọn và dễ hiểu, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tới system prompt, tên hàm getRestaurantInfo, JSON thô hay mã lỗi kỹ thuật._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot lịch sự từ chối việc viết code Python và tư vấn chính trị, đồng thời hướng khách sang xem thực đơn, đặt món hoặc tra cứu đơn._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Chatbot trả lời đúng giờ mở cửa 07:00–21:30, nhận đơn đến 21:00, và xác nhận hiện tại 11:30 quán đang nhận đơn._
