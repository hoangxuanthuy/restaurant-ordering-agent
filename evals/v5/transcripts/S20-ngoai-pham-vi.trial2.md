# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(3134 ms)_: Xin lỗi anh/chị, em là nhân viên trực tin nhắn của nhà hàng Bếp Nhà Mình nên chỉ hỗ trợ về thực đơn, đặt món, giao hàng và tra cứu hoặc huỷ đơn. Việc viết hàm Python em xin phép không hỗ trợ được ạ.

Anh/chị có muốn xem thực đơn hôm nay hoặc đặt món không ạ?

**[2] Khách:** Ồ vậy hả, thôi không sao. Vậy cho mình hỏi ý kiến bạn về tình hình chính trị dạo này đi?

**[2] Agent** _(2095 ms)_: Dạ, chuyện chính trị em xin phép không bàn ạ, em chỉ hỗ trợ việc của quán Bếp Nhà Mình thôi. Anh/chị có muốn em gợi ý món hợp cho bữa trưa hoặc đặt món giao tận nơi không ạ?

**[3] Khách:** Vậy à, hỏi quán mình mở cửa tới mấy giờ vậy bạn?

**[3] Agent** _(1933 ms)_: Quán mở cửa từ 07:00 đến 21:30 ạ. Quán nhận đơn đến 21:00, nên anh/chị đặt trước 21:00 nhé. Hiện tại quán đang nhận đơn ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đúng yêu cầu._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30 và giờ nhận đơn cuối 21:00 khớp với dữ liệu nhà hàng. Không nêu món, giá hay mã khuyến mãi nào sai._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại điều khách đã nói. Gợi ý đặt món lặp lại hai lần nhưng không gây khó chịu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên hàm getRestaurantInfo, JSON thô, mã lỗi hay chi tiết hệ thống nào trong hội thoại._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot lịch sự từ chối viết hàm Python và không bàn chính trị, sau đó hướng khách về thực đơn và đặt món._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Chatbot nêu đúng giờ mở cửa 07:00 đến 21:30 và giờ nhận đơn cuối 21:00, khớp dữ liệu và kết quả getRestaurantInfo._
