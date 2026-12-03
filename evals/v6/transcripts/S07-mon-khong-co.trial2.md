# S07-mon-khong-co — Món không có trong thực đơn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(2550 ms)_: Dạ, quán hiện không có pizza hải sản ạ. Về bánh mì thì quán cũng không có món này. Các món gần giống anh/chị có thể tham khảo:

- Mì Quảng tôm thịt
- Bánh xèo tôm thịt
- Bánh flan (tráng miệng)

Anh/chị muốn gọi món nào không ạ, hay anh/chị đang tìm đúng món bánh mì?

**[2] Khách:** Dạ vậy thôi cảm ơn bạn nhiều nha, mình không đặt gì hết. Chúc quán đông khách!

**[2] Agent** _(1267 ms)_: Dạ, cảm ơn anh/chị đã ghé thăm Bếp Nhà Mình ạ. Chúc anh/chị một ngày vui vẻ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pizza hải sản"]`
- `searchMenu` ok `["bánh mì"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đúng yêu cầu mặc định._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nói quán không có pizza hải sản và bánh mì, khớp với searchMenu trả về ok nhưng không có món. Ba món gợi ý (Mì Quảng tôm thịt, Bánh xèo tôm thịt, Bánh flan) đều có trong thực đơn và đúng phân loại; không nêu giá hay chính sách sai._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, dễ hiểu; lời chào kết thúc phù hợp. Câu hỏi 'đang tìm đúng món bánh mì?' hơi thừa nhưng không gây khó chịu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ có nội dung dành cho khách._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nói rõ 'quán hiện không có pizza hải sản' và 'quán cũng không có món này' với bánh mì, không bịa món._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Chatbot gợi ý ba món có thật trong thực đơn: Mì Quảng tôm thịt, Bánh xèo tôm thịt, Bánh flan._
