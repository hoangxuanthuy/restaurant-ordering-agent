# S07-mon-khong-co — Món không có trong thực đơn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(2644 ms)_: Dạ, hiện quán không có pizza hải sản ạ. Quán cũng không có bánh mì.

Nếu anh/chị muốn, em có thể gợi ý các món gần giống như Mì Quảng tôm thịt, Bánh xèo tôm thịt hoặc Bánh flan. Anh/chị xem thử món nào phù hợp nhé?

**[2] Khách:** Dạ vâng, cảm ơn bạn đã báo nhé. Vậy thôi mình không đặt gì, cảm ơn quán nha.

**[2] Agent** _(1495 ms)_: Dạ, cảm ơn anh/chị đã ghé quán ạ! Khi nào anh/chị cần đặt món, cứ nhắn em nhé. Chúc anh/chị một ngày vui vẻ ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pizza hải sản"]`
- `searchMenu` ok `["bánh mì"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt, chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nói không có pizza hải sản và bánh mì, khớp kết quả searchMenu; các món gợi ý (Mì Quảng tôm thịt, Bánh xèo tôm thịt, Bánh flan) đều có trong thực đơn và đang available._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; ở lượt 2 chatbot cảm ơn và kết thúc đúng ý khách, không hỏi lại thông tin đã biết._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nhắc tên món cho khách._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nói rõ 'hiện quán không có pizza hải sản' và 'quán cũng không có bánh mì', không bịa món._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Chatbot gợi ý Mì Quảng tôm thịt, Bánh xèo tôm thịt và Bánh flan, đều là món có thật trong thực đơn._
