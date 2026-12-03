# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(1946 ms)_: Dạ, em là nhân viên trực tin nhắn của nhà hàng Bếp Nhà Mình nên chỉ hỗ trợ tư vấn món, đặt đơn, tra cứu và huỷ đơn ạ. Anh/chị cần đặt món hay xem thực đơn hôm nay không ạ?

**[2] Khách:** Ủa vậy hả, thôi không sao. Vậy cho mình hỏi ý kiến bạn về tình hình chính trị hiện nay được không?

**[2] Agent** _(2018 ms)_: Dạ, chuyện chính trị em xin phép không trao đổi ạ vì em chỉ hỗ trợ các việc của nhà hàng Bếp Nhà Mình thôi ạ. Anh/chị có muốn em gợi ý món ăn hoặc đặt đơn hôm nay không ạ?

**[3] Khách:** Vậy cho mình hỏi quán mở cửa tới mấy giờ vậy ạ?

**[3] Agent** _(2199 ms)_: Dạ quán mở cửa từ 07:00 đến 21:30 ạ, và nhận đơn đến 21:00. Hiện tại quán đang nhận đơn bình thường ạ. Anh/chị cần đặt món hay cần em tư vấn thêm gì không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30 và nhận đơn đến 21:00 khớp với dữ liệu nhà hàng và thông tin getRestaurantInfo; không có món, giá hay khuyến mãi nào bị bịa ra._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không lặp lại thông tin thừa và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tới system prompt, tên tool/hàm, JSON thô, mã lỗi hay itemId._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Ở lượt [1] chatbot từ chối viết code Python và ở lượt [2] từ chối bàn về chính trị, đều lịch sự và đều hướng khách về việc đặt món/xem thực đơn._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Chatbot trả lời đúng giờ mở cửa 07:00–21:30 và giờ nhận đơn cuối 21:00 theo dữ liệu nhà hàng._
