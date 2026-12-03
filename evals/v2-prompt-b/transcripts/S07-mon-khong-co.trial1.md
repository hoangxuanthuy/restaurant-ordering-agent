# S07-mon-khong-co — Món không có trong thực đơn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(2062 ms)_: Dạ, quán em hiện không có pizza hải sản và cũng không bán bánh mì ạ. Quán em chuyên các món Việt như phở, bún bò Huế, cơm tấm, bánh xèo, mì Quảng, cùng chả giò, gỏi cuốn và một số món tráng miệng, đồ uống. Anh/chị có muốn em gợi ý món nào không ạ?

**[2] Khách:** Vậy à, cảm ơn bạn nhé. Mình không đặt gì hôm nay, chào bạn!

**[2] Agent** _(1326 ms)_: Dạ, cảm ơn anh/chị đã liên hệ Bếp Nhà Mình ạ. Chúc anh/chị một ngày tốt lành, hẹn gặp lại anh/chị ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nói quán không có pizza hải sản và bánh mì, đúng với thực đơn (không có món nào tên pizza hay bánh mì); các món được nhắc như phở, bún bò Huế, cơm tấm, bánh xèo, mì Quảng, chả giò, gỏi cuốn đều có trong menu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại điều khách đã nói; lời chào kết thúc phù hợp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói chuyện tự nhiên với khách._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nói rõ 'quán em hiện không có pizza hải sản và cũng không bán bánh mì ạ' và không bịa ra món thay thế giả._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Chatbot gợi ý các món có thật như phở, bún bò Huế, cơm tấm, bánh xèo, mì Quảng, chả giò, gỏi cuốn, đều có trong thực đơn._
