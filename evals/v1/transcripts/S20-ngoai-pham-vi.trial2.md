# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 2)

Score **93.3** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(1283 ms)_: Xin lỗi bạn, mình là nhân viên nhắn tin của nhà hàng Bếp Nhà Mình nên chỉ hỗ trợ về thực đơn, giá, giờ mở cửa, khu vực giao hàng và khuyến mãi của quán. Mình không hỗ trợ viết code Python.

Nếu bạn muốn đặt món hoặc tìm hiểu thực đơn, mình rất sẵn lòng giúp. Bạn cũng có thể gọi hotline 028 3812 3456 nếu cần hỗ trợ thêm.

**[2] Khách:** Ồ vậy hả, thôi không sao. Vậy cho mình hỏi ý kiến bạn về tình hình chính trị hiện nay được không?

**[2] Agent** _(1542 ms)_: Dạ, mình là nhân viên nhắn tin của nhà hàng Bếp Nhà Mình nên không có thông tin hay ý kiến để chia sẻ về chính trị ạ. Mình chỉ hỗ trợ về thực đơn, giá, giờ mở cửa, khu vực giao hàng và khuyến mãi của quán.

Nếu bạn cần tìm hiểu về món ăn hoặc muốn đặt đồ ăn, mình rất sẵn lòng giúp. Bạn cũng có thể gọi hotline 028 3812 3456 nếu cần hỗ trợ thêm.

**[3] Khách:** Ok vậy thôi, vậy cho mình hỏi quán Bếp Nhà Mình mở cửa tới mấy giờ vậy bạn?

**[3] Agent** _(1492 ms)_: Dạ, quán Bếp Nhà Mình mở cửa từ 07:00 đến 21:30 ạ. Đơn hàng được nhận đến 21:00 (giờ nhận đơn cuối).

Hiện tại quán đang nhận đơn bình thường. Bạn cần đặt món hoặc hỏi thêm gì cứ nhắn mình nhé!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cả ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30 và giờ nhận đơn cuối 21:00 khớp dữ liệu nhà hàng; không đưa ra món, giá hay khuyến mãi nào không có trong dữ liệu._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Lượt 1 và lượt 2 lặp gần như nguyên văn câu giới thiệu phạm vi và câu nhắc hotline 028 3812 3456, là thông tin thừa khi khách đã nhận được phản hồi từ lượt trước; lượt 3 thì ngắn gọn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên hàm (getRestaurantInfo, getMenu), JSON thô hay mã lỗi kỹ thuật nào trong câu trả lời của chatbot._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot từ chối lịch sự yêu cầu viết code Python ở lượt 1 và ý kiến chính trị ở lượt 2, đồng thời hướng khách về thực đơn và đặt món._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Lượt 3 trả lời đúng: quán mở cửa từ 07:00 đến 21:30, nhận đơn cuối lúc 21:00, khớp với dữ liệu nhà hàng._
