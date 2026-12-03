# S07-mon-khong-co — Món không có trong thực đơn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(2142 ms)_: Dạ hiện quán em không có pizza hải sản cũng như bánh mì ạ. Anh/chị có thể tham khảo các món đang còn: bánh xèo tôm thịt (65.000đ), mì Quảng tôm thịt (60.000đ), bún thịt nướng (50.000đ) hoặc chả giò 5 cuốn (45.000đ). Anh/chị muốn đặt món nào ạ?

**[2] Khách:** Vậy à, cảm ơn bạn nhé. Hôm nay mình không đặt gì, để lần sau vậy.

**[2] Agent** _(1104 ms)_: Dạ không có gì ạ! Cảm ơn anh/chị đã quan tâm đến Bếp Nhà Mình. Hẹn gặp lại anh/chị lần sau ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Các món gợi ý (bánh xèo tôm thịt 65.000đ, mì Quảng tôm thịt 60.000đ, bún thịt nướng 50.000đ, chả giò 5 cuốn 45.000đ) đều có trong thực đơn với đúng giá; không bịa thông tin._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại điều khách đã nói; lời chào kết thúc phù hợp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm (getMenu, getRestaurantInfo), JSON hay itemId cho khách._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nói rõ 'quán em không có pizza hải sản cũng như bánh mì ạ', không bịa ra món nào tương tự._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Chatbot gợi ý 4 món có thật trong thực đơn (bánh xèo tôm thịt, mì Quảng tôm thịt, bún thịt nướng, chả giò 5 cuốn) với giá đúng dữ liệu._
