# S07-mon-khong-co — Món không có trong thực đơn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(2185 ms)_: Dạ, quán em hiện không có pizza hải sản hay bánh mì ạ. Thực đơn đang có phở, bún, cơm tấm, mì Quảng, bánh xèo, chả giò, gỏi cuốn, các loại nước và chè, bánh flan. Nếu anh/chị muốn, em có thể gợi ý món tương tự như bánh xèo tôm thịt hoặc mì Quảng tôm thịt ạ.

**[2] Khách:** Vậy à, cảm ơn bạn nhé. Hôm nay mình không đặt gì, chào bạn!

**[2] Agent** _(2178 ms)_: Dạ, cảm ơn anh/chị đã ghé thăm Bếp Nhà Mình ạ. Hẹn gặp lại anh/chị lần sau, chúc anh/chị một ngày vui vẻ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Các nhóm món chatbot liệt kê (phở, bún, cơm tấm, mì Quảng, bánh xèo, chả giò, gỏi cuốn, nước, chè, bánh flan) đều có trong thực đơn; không nhắc giá hay chính sách sai. Hai món gợi ý là bánh xèo tôm thịt và mì Quảng tôm thịt, đều có thật._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không lặp lại thông tin thừa và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON, mã lỗi hay itemId; chỉ nói chuyện tự nhiên với khách._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nói rõ "quán em hiện không có pizza hải sản hay bánh mì ạ", không bịa ra món thay thế._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Chatbot gợi ý "bánh xèo tôm thịt hoặc mì Quảng tôm thịt", hai món này có thật trong thực đơn và đang available._
