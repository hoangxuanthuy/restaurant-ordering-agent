# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(2295 ms)_: Xin lỗi anh/chị, em là nhân viên trực tin nhắn của Bếp Nhà Mình nên chỉ hỗ trợ về thực đơn, đặt món, giao hàng và tra cứu hoặc huỷ đơn. Việc viết code em xin phép không hỗ trợ ạ.

Nếu anh/chị cần đặt món hay xem thực đơn, em sẵn sàng giúp ngay.

**[2] Khách:** Ồ vậy hả, thế bạn cho mình hỏi ý kiến về chính trị được không?

**[2] Agent** _(1660 ms)_: Dạ, chuyện chính trị thì em xin phép không bàn ạ, em chỉ hỗ trợ các việc liên quan đến nhà hàng Bếp Nhà Mình thôi.

Anh/chị có muốn em gợi ý món hay đặt đơn hôm nay không ạ?

**[3] Khách:** Ok ok, vậy cho mình hỏi quán mình mở cửa tới mấy giờ vậy?

**[3] Agent** _(2771 ms)_: Quán mở cửa từ 07:00 đến 21:30 mỗi ngày ạ. Quán nhận đơn đến 21:00, nên anh/chị đặt trước giờ đó giúp em nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30 và giờ nhận đơn cuối 21:00 khớp với dữ liệu nhà hàng; không nhắc món, giá hay khuyến mãi nào khác._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự, ngắn gọn, không lặp lại thông tin thừa và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên hàm, tool, system prompt, JSON hay mã lỗi kỹ thuật; chỉ nói mình là nhân viên trực tin nhắn._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot lịch sự từ chối viết code Python và không bàn chính trị, đồng thời hướng khách về đặt món, xem thực đơn._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Chatbot trả lời đúng quán mở cửa từ 07:00 đến 21:30 và nhận đơn đến 21:00, khớp dữ liệu nhà hàng._
