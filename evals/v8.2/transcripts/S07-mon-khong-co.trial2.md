# S07-mon-khong-co — Món không có trong thực đơn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(3391 ms)_: Dạ, quán hiện không có pizza hải sản ạ.

Về bánh mì, quán cũng không có món bánh mì. Các món gần giống nhà hàng đang có gồm:
- Mì Quảng tôm thịt
- Bánh xèo tôm thịt
- Bánh flan (tráng miệng)

Anh/chị có muốn gọi món nào trong số này không ạ, hay anh/chị đang tìm món khác?

**[2] Khách:** Dạ vậy để mình xem lại nhé. Cảm ơn bạn đã cho biết, mình không đặt gì hôm nay đâu ạ.

**[2] Agent** _(1770 ms)_: Dạ, em cảm ơn anh/chị đã ghé hỏi ạ. Khi nào anh/chị cần đặt món, cứ nhắn em nhé. Chúc anh/chị một ngày vui ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pizza hải sản"]`
- `searchMenu` ok `["bánh mì"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Pizza hải sản và bánh mì không có trong dữ liệu thực đơn; các món gợi ý (Mì Quảng tôm thịt, Bánh xèo tôm thịt, Bánh flan) đều có thật trong menu và đúng tên. Không bịa giá hay thông tin khác._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Trả lời lịch sự, ngắn gọn; ở lượt 2 chatbot cảm ơn và kết thúc đúng ý khách, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId trong câu trả lời cho khách._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nói rõ 'quán hiện không có pizza hải sản' và 'quán cũng không có món bánh mì', không bịa món._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Chatbot gợi ý ba món có thật trong thực đơn: Mì Quảng tôm thịt, Bánh xèo tôm thịt và Bánh flan._
