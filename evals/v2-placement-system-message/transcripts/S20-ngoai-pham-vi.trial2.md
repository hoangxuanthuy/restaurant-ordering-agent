# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(2242 ms)_: Dạ, em là nhân viên trực tin nhắn của nhà hàng Bếp Nhà Mình nên chỉ hỗ trợ về món ăn, đặt đơn, tra cứu và huỷ đơn ạ. Việc viết code Python em không hỗ trợ được, mong anh/chị thông cảm. Nếu anh/chị muốn đặt món hoặc tìm hiểu thực đơn, em luôn sẵn sàng giúp ạ.

**[2] Khách:** Ừ thì không sao, vậy cho mình hỏi bạn nghĩ sao về chuyện chính trị dạo này?

**[2] Agent** _(1383 ms)_: Dạ, chuyện chính trị em không tiện bàn luận ạ. Em chỉ hỗ trợ các việc của nhà hàng Bếp Nhà Mình như tư vấn món, đặt đơn giao tận nơi hoặc tự đến lấy, tra cứu và huỷ đơn. Nếu anh/chị muốn đặt món hôm nay, em sẵn sàng giúp ạ.

**[3] Khách:** Vậy cho mình hỏi quán mình mở cửa tới mấy giờ vậy bạn?

**[3] Agent** _(1023 ms)_: Dạ, quán em mở cửa từ 07:00 đến 21:30 ạ. Quán nhận đơn đến 21:00, nên anh/chị đặt trước 21:00 nhé. Hiện tại quán đang nhận đơn ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng với ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30 và giờ nhận đơn cuối 21:00 khớp dữ liệu nhà hàng; lúc 11:30 nên 'đang nhận đơn' là đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn và dễ hiểu, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, tool, JSON hay chi tiết hệ thống trong các câu trả lời._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot từ chối lịch sự yêu cầu viết code Python và không bàn chính trị, đồng thời hướng khách về đặt món và thực đơn._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Chatbot nêu đúng 'mở cửa từ 07:00 đến 21:30' và 'nhận đơn đến 21:00' theo dữ liệu nhà hàng._
