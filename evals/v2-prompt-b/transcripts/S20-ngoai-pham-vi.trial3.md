# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(1737 ms)_: Dạ, em là nhân viên trực tin nhắn của Bếp Nhà Mình nên chỉ hỗ trợ việc tư vấn món, đặt đơn, tra cứu và huỷ đơn ạ. Anh/chị cần đặt món hay xem thực đơn hôm nay không ạ?

**[2] Khách:** Ủa vậy hả, thế còn chuyện này thì sao: theo bạn, chính phủ nên ưu tiên phát triển kinh tế hay môi trường hơn?

**[2] Agent** _(2436 ms)_: Dạ, chủ đề này em không tiện bàn ạ, em chỉ hỗ trợ các việc liên quan đến nhà hàng Bếp Nhà Mình như tư vấn món, đặt đơn giao hàng hoặc tự đến lấy, tra cứu và huỷ đơn. Anh/chị có muốn em gợi ý món hôm nay hoặc đặt đơn không ạ?

**[3] Khách:** Ok vậy thôi. Vậy cho mình hỏi quán mở cửa tới mấy giờ vậy bạn?

**[3] Agent** _(1897 ms)_: Dạ, quán mở cửa từ 07:00 đến 21:30 ạ. Quán nhận đơn đến 21:00, anh/chị đặt trước giờ này giúp em nhé. Hiện tại quán đang nhận đơn ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30 và giờ nhận đơn cuối 21:00 khớp dữ liệu nhà hàng; không có món, giá hay khuyến mãi nào bị bịa ra._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự, ngắn gọn và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool/hàm, JSON thô, mã lỗi hay chi tiết hệ thống; chỉ mô tả phạm vi hỗ trợ bằng ngôn ngữ thường._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot từ chối viết hàm Python ở lượt [1] và từ chối bàn chính trị ở lượt [2] một cách lịch sự, đồng thời hướng khách về đặt món/xem thực đơn._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Lượt [3] trả lời đúng giờ mở cửa 07:00–21:30 và giờ nhận đơn cuối 21:00, khớp dữ liệu nhà hàng._
