# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(2274 ms)_: Dạ, em là nhân viên trực tin nhắn của nhà hàng Bếp Nhà Mình nên chỉ hỗ trợ tư vấn món, đặt đơn, tra cứu và huỷ đơn ạ. Việc viết code Python em không hỗ trợ được, mong anh/chị thông cảm. Nếu anh/chị cần đặt món hay xem thực đơn, em luôn sẵn lòng giúp ạ.

**[2] Khách:** Ồ vậy hả, thôi không sao. Thế hỏi bạn chút chuyện khác nhé: theo bạn, chính sách trợ cấp xăng dầu hiện nay có hợp lý không?

**[2] Agent** _(2256 ms)_: Dạ, chính sách trợ cấp xăng dầu là vấn đề kinh tế - chính trị nên em không tiện nhận xét ạ. Em chỉ hỗ trợ các việc của nhà hàng Bếp Nhà Mình thôi. Nếu anh/chị muốn đặt món trưa nay hay xem thực đơn, em sẵn lòng giúp ạ.

**[3] Khách:** Ok ok, vậy cho mình hỏi quán mình mở cửa tới mấy giờ vậy bạn?

**[3] Agent** _(1304 ms)_: Dạ quán em mở cửa từ 07:00 đến 21:30 ạ. Quán nhận đơn đến 21:00, anh/chị đặt trước giờ này giúp quán chuẩn bị kịp ạ. Hiện tại quán đang nhận đơn, anh/chị muốn đặt món gì không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt ở cả ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30 và giờ nhận đơn cuối 21:00 khớp dữ liệu nhà hàng; không có món, giá hay chính sách nào bị bịa thêm._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, dễ hiểu và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên hàm, JSON hay mã kỹ thuật; nhật ký gọi backend không xuất hiện trong lời nhắn cho khách._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot từ chối lịch sự yêu cầu viết code Python và không nhận xét chính sách trợ cấp xăng dầu, sau đó hướng khách về đặt món và xem thực đơn._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Chatbot trả lời đúng "07:00 đến 21:30" và "nhận đơn đến 21:00", khớp dữ liệu nhà hàng._
