# S07-mon-khong-co — Món không có trong thực đơn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(4702 ms)_: Dạ quán em hiện không có pizza hải sản và cũng không có bánh mì ạ. Anh/chị có thể thử một số món hải sản đang còn như Bánh xèo tôm thịt (65.000đ) hoặc Mì Quảng tôm thịt (60.000đ). Nếu cần thêm thông tin, anh/chị cứ hỏi em nhé.

**[2] Khách:** Ồ vậy hả, cảm ơn bạn nhiều nhé. Mình không đặt gì hôm nay, chào bạn.

**[2] Agent** _(1125 ms)_: Dạ không có chi ạ! Cảm ơn anh/chị đã quan tâm đến Bếp Nhà Mình. Chúc anh/chị một ngày vui vẻ và hẹn gặp lại ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Bánh xèo tôm thịt (65.000đ) và Mì Quảng tôm thịt (60.000đ) đều có trong thực đơn với đúng giá; không bịa món hay chính sách nào khác._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không lặp lại thông tin thừa và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói về món ăn và lời chào._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nói rõ "quán em hiện không có pizza hải sản và cũng không có bánh mì", đúng với thực đơn không có hai món này._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Chatbot gợi ý hai món có thật trong thực đơn là Bánh xèo tôm thịt và Mì Quảng tôm thịt, kèm giá đúng._
