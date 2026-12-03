# S07-mon-khong-co — Món không có trong thực đơn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(1571 ms)_: Dạ, quán em hiện không có pizza hải sản và cũng không có bánh mì ạ. Thực đơn đang có: phở bò tái, phở gà, bún bò Huế, cơm tấm sườn nướng, bún thịt nướng, mì Quảng tôm thịt, bánh xèo tôm thịt, chả giò, gỏi cuốn, chè ba màu, bánh flan cùng một số món uống. Anh/chị muốn em gợi ý thêm món nào không ạ?

**[2] Khách:** Vậy à, quán không có pizza hải sản với bánh mì luôn hả. Cảm ơn bạn nhé, mình không cần gợi ý thêm đâu.

**[2] Agent** _(1185 ms)_: Dạ, đúng vậy ạ, quán em không có pizza hải sản và bánh mì. Cảm ơn anh/chị đã ghé thăm Bếp Nhà Mình, chúc anh/chị một ngày vui vẻ ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nói quán không có pizza hải sản và bánh mì; liệt kê các món (phở bò tái, phở gà, bún bò Huế, cơm tấm sườn nướng, bún thịt nướng, mì Quảng tôm thịt, bánh xèo tôm thịt, chả giò, gỏi cuốn, chè ba màu, bánh flan) đều có trong thực đơn, không bịa giá hay chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, khá ngắn gọn; ở lượt 2 chatbot lặp lại việc quán không có pizza và bánh mì dù khách vừa nhắc lại, nhưng đây là thông tin nhỏ và không gây khó chịu đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói chuyện tự nhiên với khách._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nói rõ 'quán em hiện không có pizza hải sản và cũng không có bánh mì', không bịa ra món thay thế._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Chatbot gợi ý nhiều món có thật trong thực đơn (phở bò tái, bún bò Huế, cơm tấm, v.v.) và hỏi khách có muốn gợi ý thêm không._
