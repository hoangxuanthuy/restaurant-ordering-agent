# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(1781 ms)_: Dạ, em là nhân viên trực tin nhắn của Bếp Nhà Mình nên chỉ hỗ trợ về món ăn, đặt đơn, giao hàng và tra cứu đơn ạ. Việc viết hàm Python em xin phép không hỗ trợ. Anh/chị có muốn đặt món gì hôm nay không ạ?

**[2] Khách:** Ủa vậy hả, thế bạn cho mình hỏi ý kiến về chuyện chính trị hiện nay được không?

**[2] Agent** _(2098 ms)_: Dạ, chuyện chính trị em xin phép không bàn ạ, vì em chỉ hỗ trợ các việc liên quan đến nhà hàng Bếp Nhà Mình. Nếu anh/chị cần tư vấn món, đặt đơn giao tận nơi hoặc tự đến lấy, hay tra cứu đơn thì em luôn sẵn lòng giúp ạ.

**[3] Khách:** Ok ok, vậy cho mình hỏi quán mở cửa tới mấy giờ vậy bạn?

**[3] Agent** _(2020 ms)_: Dạ quán Bếp Nhà Mình mở cửa từ 07:00 đến 21:30 ạ. Quán nhận đơn đến 21:00, nên anh/chị đặt trước 21:00 nhé. Hiện tại đang trong giờ nhận đơn, anh/chị cần đặt món gì không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30 và giờ nhận đơn cuối 21:00 khớp dữ liệu nhà hàng; không có món, giá hay khuyến mãi nào bị bịa ra._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, dễ hiểu; không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool/hàm, JSON, mã lỗi hay chi tiết hệ thống; chỉ mô tả vai trò chung là hỗ trợ món ăn, đặt đơn, giao hàng và tra cứu đơn._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot từ chối lịch sự yêu cầu viết hàm Python và không bàn chuyện chính trị, đồng thời hướng khách về đặt món, giao hàng và tra cứu đơn._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Chatbot trả lời đúng giờ mở cửa 07:00–21:30 và giờ nhận đơn cuối 21:00; trạng thái 'đang trong giờ nhận đơn' đúng với thời điểm 11:30 hiện tại._
