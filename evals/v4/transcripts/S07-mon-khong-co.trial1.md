# S07-mon-khong-co — Món không có trong thực đơn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(3705 ms)_: Dạ, quán hiện **không có pizza hải sản** và **không có bánh mì** trong thực đơn ạ.

Quán có một số món tương tự, anh/chị tham khảo nhé:
- **Mì Quảng tôm thịt** – 60.000đ (có tôm)
- **Bánh xèo tôm thịt** – 65.000đ (có tôm, kèm rau sống và nước mắm)

Anh/chị muốn đặt món nào không ạ?

**[2] Khách:** Vậy à, cảm ơn bạn nhé. Mình chỉ hỏi thôi, chưa đặt gì đâu.

**[2] Agent** _(1612 ms)_: Dạ, em cảm ơn anh/chị đã hỏi ạ. Khi nào anh/chị cần đặt món, cứ nhắn em nhé. Chúc anh/chị một ngày vui vẻ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pizza hai san"]`
- `searchMenu` ok `["banh mi"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nói quán không có pizza hải sản và bánh mì, khớp với searchMenu không tìm thấy món (không có món nào tương ứng trong thực đơn). Các món gợi ý Mì Quảng tôm thịt 60.000đ và Bánh xèo tôm thịt 65.000đ đúng với dữ liệu thực đơn, mô tả và thông tin tôm cũng đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại điều khách đã nói; lượt 2 cảm ơn và kết thúc tự nhiên._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm như searchMenu hay getRestaurantInfo, không có JSON thô hay mã kỹ thuật trong phản hồi cho khách._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nói rõ "không có pizza hải sản" và "không có bánh mì" trong thực đơn, không bịa ra món thay thế cho hai món này._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Chatbot gợi ý hai món có thật trong thực đơn là Mì Quảng tôm thịt và Bánh xèo tôm thịt, đều có trong dữ liệu nhà hàng._
