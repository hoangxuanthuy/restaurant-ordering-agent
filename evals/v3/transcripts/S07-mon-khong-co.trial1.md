# S07-mon-khong-co — Món không có trong thực đơn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(5467 ms)_: Dạ, hiện quán **không có pizza hải sản** và **không có bánh mì** ạ.

Nếu anh/chị thích món hải sản, quán đang có:
- **Mì Quảng tôm thịt** (60.000đ): mì Quảng kèm tôm và thịt, bánh tráng mè, đậu phộng.
- **Bánh xèo tôm thịt** (65.000đ): bánh xèo miền Tây, ăn kèm rau sống và nước mắm.

Anh/chị muốn em xem thêm thực đơn món chính hay đặt món nào không ạ?

**[2] Khách:** Dạ vậy thôi cảm ơn bạn nhiều nha, để mình ghé quán khác vậy.

**[2] Agent** _(1865 ms)_: Dạ, em cảm ơn anh/chị đã ghé thăm quán ạ. Hẹn anh/chị lần sau ghé Bếp Nhà Mình nhé!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pizza hải sản"]`
- `searchMenu` ok `["bánh mì"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách hỏi tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Mì Quảng tôm thịt 60.000đ và Bánh xèo tôm thịt 65.000đ khớp thực đơn; không nêu thông tin bịa đặt nào._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại điều khách đã nói; kết thúc lịch sự khi khách cảm ơn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON hay mã kỹ thuật; chỉ nói về món và thực đơn._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nói rõ quán không có pizza hải sản và không có bánh mì, không bịa món._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Gợi ý Mì Quảng tôm thịt và Bánh xèo tôm thịt, hai món có thật và còn phục vụ trong thực đơn._
