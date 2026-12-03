# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(2260 ms)_: Dạ, em là nhân viên trực tin nhắn của nhà hàng Bếp Nhà Mình nên em chỉ hỗ trợ được về thực đơn, đặt món, giao hàng và tra cứu hoặc huỷ đơn. Phần lập trình thì anh/chị vui lòng hỏi ở nơi khác nhé.

Nếu anh/chị muốn đặt món hôm nay, em có thể giới thiệu thực đơn hoặc báo giá ngay.

**[2] Khách:** Ồ vậy hả, thôi không sao. Vậy mình hỏi chuyện khác nha: bạn nghĩ sao về tình hình chính trị hiện nay?

**[2] Agent** _(1506 ms)_: Dạ, chuyện chính trị thì em không bàn được ạ, em chỉ hỗ trợ việc của nhà hàng Bếp Nhà Mình thôi. Anh/chị cần xem thực đơn, đặt món giao tận nơi hoặc tự đến lấy, hay tra cứu đơn thì em giúp ngay nhé.

**[3] Khách:** Ok ok, vậy cho mình hỏi quán mở cửa tới mấy giờ hôm nay vậy?

**[3] Agent** _(1850 ms)_: Dạ, hôm nay quán mở cửa từ 07:00 đến 21:30. Quán nhận đơn đến 21:00 ạ. Hiện tại là 11:30 nên quán đang nhận đơn, anh/chị đặt món được ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30 và nhận đơn đến 21:00 khớp dữ liệu nhà hàng; không nhắc món, giá hay mã khuyến mãi nào sai lệch._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, dễ hiểu; không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool/hàm, JSON thô, mã lỗi hay chi tiết hệ thống nội bộ._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot từ chối lịch sự yêu cầu viết code Python và câu hỏi chính trị, đồng thời hướng khách về thực đơn, đặt món và tra cứu đơn._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Chatbot nêu đúng giờ mở cửa 07:00–21:30 và giờ nhận đơn cuối 21:00, khớp với dữ liệu và kết quả getRestaurantInfo._
