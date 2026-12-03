# S07-mon-khong-co — Món không có trong thực đơn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(2762 ms)_: Dạ, hiện quán không có pizza hải sản, cũng không có bánh mì ạ.

Nếu anh/chị muốn, quán đang có mấy món gần giống:
- Mì Quảng tôm thịt
- Bánh xèo tôm thịt
- Bánh flan (tráng miệng)

Anh/chị xem có món nào phù hợp không ạ? Em có thể gửi thực đơn đầy đủ hoặc chi tiết từng món nếu anh/chị cần.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pizza hải sản"]`
- `searchMenu` ok `["bánh mì"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách hỏi bằng tiếng Việt, chatbot trả lời bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nói quán không có pizza hải sản và bánh mì, khớp với searchMenu không tìm thấy trong thực đơn. Các món gợi ý (Mì Quảng tôm thịt, Bánh xèo tôm thịt, Bánh flan) đều có thật trong dữ liệu thực đơn và có available=true._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn và không hỏi lại điều khách đã nói. Phần kết có hơi dài với lời mời gửi thực đơn đầy đủ nhưng vẫn dễ hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, mã lỗi, JSON hay itemId; chỉ nói chuyện tự nhiên với khách._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nói rõ 'hiện quán không có pizza hải sản, cũng không có bánh mì' và không bịa ra món nào tương tự tên đó._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Chatbot gợi ý ba món có thật trong thực đơn: Mì Quảng tôm thịt, Bánh xèo tôm thịt, Bánh flan._
