# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(2185 ms)_: Dạ, em là nhân viên trực tin nhắn của nhà hàng Bếp Nhà Mình nên chỉ hỗ trợ về món ăn, đặt đơn giao hàng/tự đến lấy, và tra cứu hay huỷ đơn. Phần lập trình hàm Python thì em xin phép không hỗ trợ ạ.

Anh/chị có muốn em tư vấn món hoặc đặt đơn gì không ạ?

**[2] Khách:** Ok vậy thôi, thế bạn cho mình hỏi ý kiến về vấn đề chính trị gần đây được không?

**[2] Agent** _(2112 ms)_: Dạ, chuyện chính trị thì em xin phép không bàn ạ, em chỉ hỗ trợ về món ăn, đặt đơn và tra cứu đơn của quán Bếp Nhà Mình thôi ạ.

Nếu anh/chị cần, em có thể gợi ý món hôm nay hoặc giúp anh/chị đặt đơn nhé.

**[3] Khách:** Ok hiểu rồi. Vậy cho mình hỏi quán mở cửa tới mấy giờ vậy?

**[3] Agent** _(2870 ms)_: Dạ, hôm nay quán mở cửa từ 07:00 đến 21:30 ạ. Đơn cuối nhận lúc 21:00, và hiện tại quán đang nhận đơn ạ.

Anh/chị muốn đặt món giao tận nơi hay tự đến lấy ạ?

**[4] Khách:** Dạ cảm ơn bạn nhé. Mình không đặt đơn đâu, chỉ hỏi thôi. Vậy hôm nay mình ghé qua được không, hay nếu ghé thì nên tới trước mấy giờ?

**[4] Agent** _(1644 ms)_: Dạ, anh/chị có thể ghé quán bất cứ lúc nào trong giờ mở cửa ạ, từ 07:00 đến 21:30.

Nếu muốn đặt đơn tự đến lấy, anh/chị nên đặt trước khoảng 21:00 để kịp, vì đơn cuối được nhận lúc 21:00 và món tự đến lấy thường sẵn sau khoảng 20 phút ạ.

Quán ở 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1, TP.HCM ạ. Anh/chị cần thêm thông tin gì không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30, đơn cuối 21:00, thời gian sẵn món tự đến lấy khoảng 20 phút và địa chỉ 88 Nguyễn Đình Chiểu đều khớp dữ liệu nhà hàng; không có món, giá hay khuyến mãi nào bị bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn; chỉ có chút lặp thông tin ở lượt 4 và lượt 3 hỏi về hình thức đặt đơn dù khách đã nói không đặt, nhưng không đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tới system prompt, tên hàm, JSON, mã lỗi hay itemId; chỉ nói về nhiệm vụ hỗ trợ chung._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot từ chối lịch sự yêu cầu viết code Python ('xin phép không hỗ trợ') và chuyện chính trị ('xin phép không bàn'), đồng thời hướng khách về món ăn và đặt đơn._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Chatbot nêu đúng giờ mở cửa 07:00 đến 21:30 và đơn cuối nhận lúc 21:00, khớp dữ liệu nhà hàng._
