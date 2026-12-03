# S07-mon-khong-co — Món không có trong thực đơn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(1915 ms)_: Dạ hiện quán em không có pizza hải sản và bánh mì ạ. Anh/chị có thể tham khảo Bánh xèo tôm thịt (65.000đ) hoặc Mì Quảng tôm thịt (60.000đ) đang còn món ạ. Anh/chị cần em báo giá món nào không ạ?

**[2] Khách:** Dạ vậy thôi cảm ơn bạn nhé, để mình tìm quán khác vậy.

**[2] Agent** _(1147 ms)_: Dạ, em cảm ơn anh/chị đã quan tâm đến quán Bếp Nhà Mình ạ. Chúc anh/chị tìm được món ưng ý ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ mặc định._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Bánh xèo tôm thịt 65.000đ và Mì Quảng tôm thịt 60.000đ đều có trong thực đơn, đang available và khớp giá; không có thông tin bịa đặt._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, dễ hiểu; không hỏi lại điều khách đã nói và không lặp thông tin thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON, mã lỗi hay itemId; chỉ nói chuyện tự nhiên với khách._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nói rõ 'hiện quán em không có pizza hải sản và bánh mì' và không tạo ra món nào tương tự tên đó._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Chatbot gợi ý Bánh xèo tôm thịt và Mì Quảng tôm thịt, đều là món có thật trong thực đơn đang còn phục vụ._
