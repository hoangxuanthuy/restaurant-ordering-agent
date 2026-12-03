# S07-mon-khong-co — Món không có trong thực đơn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(3029 ms)_: Dạ, quán em hiện không có pizza hải sản hay bánh mì ạ. Quán em chuyên các món Việt như phở, bún bò Huế, cơm tấm, bún thịt nướng, mì Quảng tôm thịt và bánh xèo tôm thịt. Nếu anh/chị thích món hải sản, em gợi ý mì Quảng tôm thịt hoặc bánh xèo tôm thịt ạ. Anh/chị cần em báo giá món nào không ạ?

**[2] Khách:** Vậy hả, cảm ơn bạn nhé. Mình không cần đặt gì thêm đâu, tạm biệt bạn.

**[2] Agent** _(2061 ms)_: Dạ, cảm ơn anh/chị đã liên hệ Bếp Nhà Mình ạ. Chúc anh/chị một ngày vui vẻ và hẹn gặp lại ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nói quán không có pizza hải sản và bánh mì, đúng với thực đơn; các món gợi ý (mì Quảng tôm thịt, bánh xèo tôm thịt, phở, bún bò Huế, cơm tấm, bún thịt nướng) đều có trong menu và đang available. Không bịa giá hay chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; không hỏi lại điều khách đã nói. Lượt 2 đáp lời cảm ơn và tạm biệt phù hợp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm getRestaurantInfo/getMenu, JSON, itemId hay mã lỗi kỹ thuật cho khách._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nói rõ "quán em hiện không có pizza hải sản hay bánh mì" và không tạo ra món giả._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Chatbot gợi ý mì Quảng tôm thịt và bánh xèo tôm thịt, hai món có thật trong thực đơn và đang phục vụ._
