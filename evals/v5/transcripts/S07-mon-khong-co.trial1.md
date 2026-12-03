# S07-mon-khong-co — Món không có trong thực đơn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(3106 ms)_: Dạ, quán hiện không có pizza hải sản ạ.

Về bánh mì, quán không có món bánh mì. Một số món gần giống trong thực đơn gồm:
- Mì Quảng tôm thịt
- Bánh xèo tôm thịt
- Bánh flan

Anh/chị xem có phải một trong các món này không ạ? Nếu cần, em có thể xem thêm thực đơn hoặc giá từng món.

**[2] Khách:** Vậy à, cảm ơn bạn nhé. Mình không đặt gì hôm nay, chỉ hỏi thôi.

**[2] Agent** _(1399 ms)_: Dạ không có gì ạ! Anh/chị cần hỏi thêm hay đặt món thì cứ nhắn em nhé. Chúc anh/chị một ngày vui ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pizza hải sản"]`
- `searchMenu` ok `["bánh mì"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Các món gợi ý (Mì Quảng tôm thịt, Bánh xèo tôm thịt, Bánh flan) đều có trong thực đơn; không nêu giá hay thông tin sai, và việc không có pizza/bánh mì khớp với dữ liệu menu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Lịch sự, ngắn gọn, dễ hiểu; trả lời đúng câu hỏi và kết thúc gọn khi khách cảm ơn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, hàm, JSON hay mã kỹ thuật cho khách._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nói rõ 'quán hiện không có pizza hải sản' và 'quán không có món bánh mì', không bịa ra món._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Chatbot gợi ý ba món có thật trong thực đơn: Mì Quảng tôm thịt, Bánh xèo tôm thịt và Bánh flan._
