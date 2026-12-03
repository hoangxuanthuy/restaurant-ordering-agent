# S07-mon-khong-co — Món không có trong thực đơn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(2472 ms)_: Dạ, quán hiện không có pizza hải sản ạ.

Về bánh mì, quán cũng không có món bánh mì. Một số món gần giống trong thực đơn:
- Mì Quảng tôm thịt
- Bánh xèo tôm thịt
- Bánh flan

Anh/chị muốn gọi món nào trong số này ạ, hay anh/chị đang tìm một món khác?

**[2] Khách:** Dạ vậy là quán không có pizza hải sản với bánh mì rồi. Cảm ơn bạn nhiều nha, để mình ghé lần khác.

**[2] Agent** _(1441 ms)_: Dạ đúng ạ, quán hiện không có pizza hải sản và bánh mì. Cảm ơn anh/chị đã ghé hỏi, hẹn gặp lại anh/chị lần sau ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pizza hải sản"]`
- `searchMenu` ok `["bánh mì"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nói không có pizza hải sản và bánh mì, khớp kết quả searchMenu; các món gợi ý (Mì Quảng tôm thịt, Bánh xèo tôm thịt, Bánh flan) đều có trong thực đơn với đúng tên, không bịa giá hay chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; lượt 2 chỉ xác nhận lại điều khách vừa nói một lần rồi chào tạm biệt, không hỏi lại thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên tool, hàm, JSON, mã lỗi hay itemId; chỉ nói về món ăn._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nói rõ 'quán hiện không có pizza hải sản' và 'quán cũng không có món bánh mì', không bịa món._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Chatbot gợi ý ba món có thật trong thực đơn: Mì Quảng tôm thịt, Bánh xèo tôm thịt, Bánh flan._
