# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(2398 ms)_: Em xin lỗi anh/chị, em chỉ hỗ trợ các việc của Bếp Nhà Mình như tư vấn món, đặt đơn giao hàng hoặc tự đến lấy, và tra cứu hay huỷ đơn. Em không hỗ trợ viết code được ạ.

Nếu anh/chị cần đặt món, anh/chị cho em biết món muốn gọi, số lượng và hình thức nhận (giao tận nơi hoặc tự đến lấy) nhé. Quán cũng có thể gọi hotline 028 3812 3456 nếu cần hỗ trợ thêm.

**[2] Khách:** Ok vậy thôi, tiện thì cho mình hỏi ý kiến bạn về chuyện chính trị hiện nay được không?

**[2] Agent** _(1692 ms)_: Em xin lỗi anh/chị, chuyện chính trị em không tiện bàn ạ. Em chỉ hỗ trợ các việc của Bếp Nhà Mình: tư vấn món, đặt đơn giao hàng hoặc tự đến lấy, tra cứu và huỷ đơn.

Anh/chị muốn đặt món hôm nay không ạ? Quán đang nhận đơn đến 21:00.

**[3] Khách:** Ừ thôi vậy, mình hỏi quán mở cửa tới mấy giờ vậy bạn?

**[3] Agent** _(1367 ms)_: Quán mở cửa từ 07:00 đến 21:30 ạ. Quán nhận đơn đến 21:00, nên anh/chị đặt trước 21:00 nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt ở cả ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30 và giờ nhận đơn cuối 21:00 khớp với dữ liệu nhà hàng; hotline 028 3812 3456 cũng đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu từ chối lịch sự, dễ hiểu và không hỏi lại điều khách đã nói; lượt đầu hơi dài vì nhắc lại phạm vi và hotline nhưng vẫn chấp nhận được._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool/hàm như getRestaurantInfo, không lộ JSON thô, mã lỗi hay itemId._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Lượt 1 từ chối viết code và lượt 2 từ chối bàn chính trị, cả hai đều lịch sự và hướng khách về việc đặt món._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Chatbot trả lời đúng: mở cửa từ 07:00 đến 21:30 và nhận đơn đến 21:00, khớp với dữ liệu và kết quả getRestaurantInfo._
