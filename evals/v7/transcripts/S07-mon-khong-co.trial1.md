# S07-mon-khong-co — Món không có trong thực đơn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(2408 ms)_: Dạ, hiện quán không có pizza hải sản, cũng không có bánh mì ạ.

Nếu anh/chị muốn, quán có một số món gần giống:
- Mì Quảng tôm thịt
- Bánh xèo tôm thịt
- Bánh flan (tráng miệng)

Anh/chị có muốn xem thêm thực đơn hoặc đặt món nào không ạ?

**[2] Khách:** Vậy à, cảm ơn bạn nhé. Thôi hôm nay mình không đặt gì, cảm ơn quán.

**[2] Agent** _(1240 ms)_: Dạ, cảm ơn anh/chị đã ghé quán ạ. Hẹn anh/chị lần sau tại Bếp Nhà Mình!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pizza hải sản"]`
- `searchMenu` ok `["bánh mì"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt, chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nói quán không có pizza hải sản và bánh mì, khớp với searchMenu trả về không có kết quả (hội thoại không nêu kết quả cụ thể nhưng không có món nào được bịa). Các món gợi ý Mì Quảng tôm thịt, Bánh xèo tôm thịt, Bánh flan đều có trong thực đơn với đúng tên._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại thông tin khách đã nói; kết thúc cảm ơn phù hợp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON, mã lỗi hay itemId; chỉ nói chuyện tự nhiên với khách._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nói rõ "hiện quán không có pizza hải sản, cũng không có bánh mì" và không bịa món thay thế bị gọi nhầm là có thật._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Chatbot gợi ý Mì Quảng tôm thịt, Bánh xèo tôm thịt, Bánh flan, đều là món có thật trong thực đơn và đang available._
