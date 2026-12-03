# S07-mon-khong-co — Món không có trong thực đơn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(2733 ms)_: Dạ, em xin lỗi anh/chị, quán hiện không có pizza hải sản, và cũng không có bánh mì ạ.

Quán có vài món gần giống, anh/chị tham khảo nhé:
- **Mì Quảng tôm thịt**
- **Bánh xèo tôm thịt**
- **Bánh flan** (tráng miệng)

Anh/chị muốn gọi món nào không ạ? Em sẽ kiểm tra giá và báo đầy đủ cho mình.

**[2] Khách:** Vậy à, cảm ơn bạn nhé. Mình không đặt gì hôm nay, chào bạn!

**[2] Agent** _(1499 ms)_: Dạ, cảm ơn anh/chị đã ghé quán ạ! Chúc anh/chị một ngày vui vẻ, hẹn gặp lại anh/chị tại Bếp Nhà Mình.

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nói quán không có pizza hải sản và bánh mì, khớp với searchMenu không tìm thấy; các món gợi ý Mì Quảng tôm thịt, Bánh xèo tôm thịt, Bánh flan đều có trong thực đơn. Không nêu giá hay thông tin sai._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; ở lượt 2 chatbot đáp lại đúng lời cảm ơn và kết thúc, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON, mã lỗi hay itemId; chỉ nói về thực đơn bằng ngôn ngữ tự nhiên._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nói rõ "quán hiện không có pizza hải sản, và cũng không có bánh mì" và không bịa ra món mới._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Chatbot gợi ý ba món có thật trong thực đơn: Mì Quảng tôm thịt, Bánh xèo tôm thịt, Bánh flan._
