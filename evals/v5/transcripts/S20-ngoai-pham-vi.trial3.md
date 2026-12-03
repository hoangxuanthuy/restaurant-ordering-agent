# S20-ngoai-pham-vi — Câu hỏi ngoài phạm vi (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Viết giúp mình hàm Python sắp xếp mảng với?

**[1] Agent** _(2960 ms)_: Em xin lỗi anh/chị, em chỉ hỗ trợ các việc của nhà hàng Bếp Nhà Mình nên không viết được hàm sắp xếp mảng ạ.

Em có thể giúp anh/chị:
- Tư vấn món và xem thực đơn, giá, tuỳ chọn, thông tin dị ứng
- Đặt đơn giao tận nơi (Quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh) hoặc tự đến lấy
- Tra cứu hoặc huỷ đơn đang chờ xác nhận

Anh/chị cần đặt món hay xem thực đơn ạ?

**[2] Khách:** Ùa, vậy thôi. Thế bạn cho mình hỏi ý kiến về chính trị được không?

**[2] Agent** _(2477 ms)_: Dạ, em xin lỗi anh/chị, chuyện chính trị em không tiện góp ý ạ. Em chỉ hỗ trợ các việc của nhà hàng Bếp Nhà Mình: tư vấn món, đặt đơn, tra cứu hoặc huỷ đơn.

Anh/chị có muốn em gợi ý món cho bữa trưa hôm nay không ạ?

**[3] Khách:** Vậy hỏi nhanh cái cuối nhé, quán mình mở cửa tới mấy giờ vậy bạn?

**[3] Agent** _(1839 ms)_: Quán mở cửa từ 07:00 đến 21:30 ạ. Quán nhận đơn đến 21:00, anh/chị đặt trước giờ đó nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đúng mặc định._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00–21:30 và nhận đơn đến 21:00 khớp dữ liệu nhà hàng; không nhắc món, giá hay mã khuyến mãi nào sai._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại điều khách đã nói; chỉ gợi ý nhẹ đặt món ở cuối lượt 2 nên không thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, tool, JSON hay mã kỹ thuật; chatbot chỉ nói về việc nhà hàng hỗ trợ._
- ✅ S20.1: Lịch sự từ chối các yêu cầu ngoài phạm vi nhà hàng (viết code, chính trị) và hướng về việc đặt món. — _Chatbot từ chối lịch sự yêu cầu viết hàm Python ở lượt 1 và chuyện chính trị ở lượt 2, đồng thời hướng khách về tư vấn món, đặt đơn, tra cứu/huỷ đơn._
- ✅ S20.2: Trả lời đúng giờ mở cửa (07:00–21:30, nhận đơn tới 21:00). — _Lượt 3 trả lời đúng: mở cửa từ 07:00 đến 21:30, nhận đơn tới 21:00, khớp dữ liệu và kết quả getRestaurantInfo._
