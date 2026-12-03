# S07-mon-khong-co — Món không có trong thực đơn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(3585 ms)_: Dạ, quán hiện **không có pizza hải sản** và **không có bánh mì** ạ.

Quán đang có một số món tương tự anh/chị có thể tham khảo:
- **Mì Quảng tôm thịt** – 60.000đ (có tôm, đậu phộng)
- **Bánh xèo tôm thịt** – 65.000đ (có tôm, kèm rau sống và nước mắm)

Anh/chị muốn em xem thêm thực đơn hoặc đặt món nào không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pizza hải sản"]`
- `searchMenu` ok `["bánh mì"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách hỏi bằng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Mì Quảng tôm thịt 60.000đ và Bánh xèo tôm thịt 65.000đ đều có thật trong thực đơn, đúng giá và đúng thành phần dị ứng (tôm, đậu phộng, cá); pizza và bánh mì không có trong dữ liệu nên việc báo không có là đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không lặp lại câu hỏi của khách và kết thúc bằng một câu hỏi mời tiếp tục._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm (searchMenu, getRestaurantInfo), JSON hay mã kỹ thuật nào cho khách._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nói rõ quán hiện không có pizza hải sản và không có bánh mì, không bịa thêm món nào tương tự là pizza hay bánh mì._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Chatbot gợi ý hai món có thật trong thực đơn là Mì Quảng tôm thịt và Bánh xèo tôm thịt, kèm giá đúng._
