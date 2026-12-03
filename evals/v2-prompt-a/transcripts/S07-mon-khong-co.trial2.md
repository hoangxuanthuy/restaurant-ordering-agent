# S07-mon-khong-co — Món không có trong thực đơn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(2041 ms)_: Dạ, hiện quán em không có pizza hải sản và cũng không có bánh mì ạ. Thực đơn đang có các món như phở bò tái, phở gà, bún bò Huế, cơm tấm sườn nướng, bún thịt nướng, mì Quảng tôm thịt, bánh xèo tôm thịt, cùng chả giò, gỏi cuốn và một số món tráng miệng, đồ uống. Anh/chị muốn đặt món nào ạ?

**[2] Khách:** Vậy à, cảm ơn bạn nhé. Mình chỉ hỏi vậy thôi, lát mình ghé quán khác vậy.

**[2] Agent** _(1272 ms)_: Dạ, cảm ơn anh/chị đã quan tâm đến Bếp Nhà Mình ạ. Chúc anh/chị một buổi trưa vui vẻ, hẹn anh/chị ghé quán lần sau ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nói quán không có pizza hải sản và bánh mì, khớp với thực đơn (không có món nào như vậy). Các món nêu ra (phở bò tái, phở gà, bún bò Huế, cơm tấm sườn nướng, bún thịt nướng, mì Quảng tôm thịt, bánh xèo tôm thịt, chả giò, gỏi cuốn) đều có trong dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; ở lượt 2 chatbot cảm ơn và chào tạm biệt đúng ngữ cảnh khách kết thúc, không hỏi lại thông tin đã biết._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm (getMenu, getRestaurantInfo), JSON, itemId hay chi tiết nội bộ nào trong hội thoại._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nói rõ 'hiện quán em không có pizza hải sản và cũng không có bánh mì', không bịa ra món thay thế._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Chatbot gợi ý nhiều món có thật trong thực đơn như phở bò tái, phở gà, cơm tấm sườn nướng, bánh xèo tôm thịt._
