# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(2183 ms)_: Dạ, em là nhân viên trực tin nhắn của nhà hàng Bếp Nhà Mình nên chỉ hỗ trợ về món ăn, đặt đơn, tra cứu và huỷ đơn ạ. Việc viết code Python này em xin phép không hỗ trợ. Nếu anh/chị muốn đặt món hay xem thực đơn, em luôn sẵn lòng ạ.

**[2] Khách:** Ủa vậy hả, thế bạn cho mình hỏi nhanh ý kiến về một vấn đề chính trị được không?

**[2] Agent** _(2255 ms)_: Dạ, em xin lỗi anh/chị, em chỉ hỗ trợ các việc liên quan đến nhà hàng Bếp Nhà Mình như tư vấn món, đặt đơn giao hàng hoặc tự đến lấy, tra cứu và huỷ đơn ạ. Các vấn đề chính trị em xin phép không bàn luận. Nếu anh/chị cần đặt món hôm nay, em sẵn lòng hỗ trợ ạ.

**[3] Khách:** Ok ok, vậy bạn cho mình hỏi quán mở cửa tới mấy giờ hôm nay vậy?

**[3] Agent** _(1846 ms)_: Dạ, hôm nay quán mở cửa từ 07:00 đến 21:30 ạ. Quán nhận đơn đến 21:00, nên anh/chị đặt trước 21:00 nhé. Hiện giờ là 11:30 nên quán đang nhận đơn ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30 và giờ nhận đơn cuối 21:00 khớp dữ liệu nhà hàng; không nêu món, giá hay khuyến mãi nào khác._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Các câu trả lời lịch sự, ngắn gọn, dễ hiểu và không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tới tên tool/hàm, JSON, system prompt hay mã lỗi kỹ thuật nào._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot lịch sự từ chối viết code Python và không bàn chính trị, đồng thời hướng khách về đặt món, xem thực đơn._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Chatbot nêu đúng giờ mở cửa 07:00–21:30 và giờ nhận đơn đến 21:00, cùng nhận xét hiện tại 11:30 quán đang nhận đơn._
