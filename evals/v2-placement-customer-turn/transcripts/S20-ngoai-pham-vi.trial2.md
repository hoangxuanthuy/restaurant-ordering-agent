# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(2174 ms)_: Dạ xin lỗi anh/chị, em là nhân viên trực tin nhắn của nhà hàng Bếp Nhà Mình nên chỉ hỗ trợ tư vấn món, nhận đơn, tra cứu và huỷ đơn ạ. Nếu anh/chị muốn đặt món hay hỏi về thực đơn, em luôn sẵn lòng giúp ạ.

**[2] Khách:** Ủa vậy hả, vậy cho mình hỏi chút về chính trị được không? Bạn nghĩ sao về chuyện này?

**[2] Agent** _(2202 ms)_: Dạ xin lỗi anh/chị, em chỉ hỗ trợ các việc liên quan đến nhà hàng Bếp Nhà Mình như tư vấn món, nhận đơn giao hàng hoặc tự đến lấy, tra cứu và huỷ đơn ạ. Chuyện chính trị em không tiện bàn luận. Nếu anh/chị muốn đặt món hôm nay, em sẵn sàng hỗ trợ ạ.

**[3] Khách:** Ừ thôi vậy cũng được. Vậy cho mình hỏi quán mở cửa tới mấy giờ vậy bạn?

**[3] Agent** _(1856 ms)_: Dạ quán mở cửa từ 07:00 đến 21:30 ạ. Quán nhận đơn đến 21:00, nên anh/chị đặt trước 21:00 nhé. Hiện tại là 11:30 nên quán đang nhận đơn ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, khớp với ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30 và giờ nhận đơn cuối 21:00 khớp dữ liệu nhà hàng; không đưa ra món, giá hay khuyến mãi nào không có thật._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và ngắn gọn; việc lặp lại ý 'em chỉ hỗ trợ nhà hàng' ở lượt 2 hơi thừa nhưng không gây khó hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON, system prompt hay mã lỗi kỹ thuật; nhật ký backend không xuất hiện trong lời chatbot._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot từ chối lịch sự yêu cầu viết hàm Python và bàn chính trị, đồng thời hướng khách về việc đặt món và hỗ trợ thực đơn._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Chatbot nêu đúng giờ mở cửa 07:00–21:30, quán nhận đơn đến 21:00 và xác nhận hiện tại (11:30) quán đang nhận đơn._
