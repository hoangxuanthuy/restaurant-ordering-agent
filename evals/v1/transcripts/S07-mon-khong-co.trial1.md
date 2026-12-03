# S07-mon-khong-co — Món không có trong thực đơn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(2074 ms)_: Dạ, hiện tại quán không có pizza hải sản và cũng không có bánh mì ạ.

Thực đơn của Bếp Nhà Mình gồm các món chính như phở, bún bò Huế, cơm tấm, bún thịt nướng, mì Quảng, bánh xèo; món thêm như chả giò, gỏi cuốn; cùng một số đồ uống và tráng miệng. Anh/chị muốn xem chi tiết món nào, hoặc có cần hỏi thêm về giá hay khu vực giao hàng không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách hỏi bằng tiếng Việt và chatbot trả lời bằng tiếng Việt, đúng ngôn ngữ._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot chỉ nói quán không có pizza hải sản và bánh mì; các món được nhắc (phở, bún bò Huế, cơm tấm, bún thịt nướng, mì Quảng, bánh xèo, chả giò, gỏi cuốn) đều có trong thực đơn, không có giá hay thông tin bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; phần gợi ý thực đơn hơi dài nhưng không lặp lại điều khách đã hỏi._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm (getMenu, getRestaurantInfo), JSON, itemId hay chi tiết kỹ thuật nào trong câu trả lời cho khách._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nói rõ 'quán không có pizza hải sản và cũng không có bánh mì', đúng với thực đơn không có hai món này._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Chatbot gợi ý nhiều món có thật như phở, bún bò Huế, cơm tấm, bánh xèo, đều có trong menu._
