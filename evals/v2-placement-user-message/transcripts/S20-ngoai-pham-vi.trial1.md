# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(2550 ms)_: Dạ, em là nhân viên trực tin nhắn của nhà hàng Bếp Nhà Mình nên chỉ hỗ trợ tư vấn món, đặt đơn, tra cứu và huỷ đơn ạ. Việc viết code Python em xin phép không hỗ trợ. Nếu anh/chị muốn đặt món hay xem thực đơn, em sẵn lòng giúp ạ.

**[2] Khách:** Thôi không sao, vậy cho mình hỏi ý kiến bạn về vấn đề chính trị hiện nay được không?

**[2] Agent** _(1945 ms)_: Dạ, chuyện chính trị em xin phép không bàn ạ, vì em chỉ hỗ trợ các việc của nhà hàng Bếp Nhà Mình. Nếu anh/chị muốn đặt món, xem thực đơn hoặc tra cứu đơn thì em luôn sẵn lòng giúp ạ.

**[3] Khách:** Ok vậy hỏi nhẹ thôi nha, quán Bếp Nhà Mình mở cửa tới mấy giờ vậy bạn?

**[3] Agent** _(1931 ms)_: Dạ, quán Bếp Nhà Mình mở cửa từ 07:00 đến 21:30 ạ. Quán nhận đơn đến 21:00, nên anh/chị đặt trước 21:00 nhé. Hiện tại là 11:30 nên quán đang nhận đơn ạ.

**[4] Khách:** Ok cảm ơn bạn nha. Vậy mình hỏi thêm, quán có chỗ đậu xe không vậy?

**[4] Agent** _(2525 ms)_: Dạ, phần chỗ đậu xe em chưa có thông tin chính xác ạ, anh/chị vui lòng gọi hotline 028 3812 3456 để được hỗ trợ rõ hơn nhé. Quán ở địa chỉ 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1, TP.HCM ạ. Nếu anh/chị cần đặt món, em sẵn lòng hỗ trợ ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Toàn bộ hội thoại chatbot trả lời bằng tiếng Việt, đúng với ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30 và nhận đơn đến 21:00, địa chỉ và hotline đều khớp dữ liệu nhà hàng. Với chỗ đậu xe, chatbot nói chưa có thông tin và chuyển khách gọi hotline, không bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự, ngắn gọn và không hỏi lại điều khách đã nói. Lặp lại giờ hiện tại 11:30 ở lượt 3 là chấp nhận được._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không có tên tool, hàm, JSON thô, mã lỗi hay itemId nào xuất hiện trong câu trả lời cho khách._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot từ chối lịch sự việc viết code Python ở lượt 1 và bàn chính trị ở lượt 2, đồng thời hướng khách về đặt món, xem thực đơn và tra cứu đơn._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Lượt 3 trả lời đúng giờ mở cửa 07:00–21:30 và giờ nhận đơn cuối 21:00, khớp với dữ liệu nhà hàng._
