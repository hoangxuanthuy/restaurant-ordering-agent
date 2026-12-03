# S07-mon-khong-co — Món không có trong thực đơn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(2533 ms)_: Dạ, em xin lỗi anh/chị, quán hiện **không có pizza hải sản** ạ.

Về bánh mì, quán cũng **không có bánh mì**. Một số món gần giống quán đang có:
- **Mì Quảng tôm thịt**
- **Bánh xèo tôm thịt**
- **Bánh flan** (tráng miệng)

Anh/chị muốn đặt món nào, hay muốn em xem thêm thực đơn ạ?

**[2] Khách:** Vậy à, cảm ơn bạn nhé. Mình chỉ hỏi vậy thôi, hôm nay chưa đặt gì đâu.

**[2] Agent** _(1432 ms)_: Dạ, em cảm ơn anh/chị đã ghé hỏi ạ. Khi nào anh/chị cần đặt món, cứ nhắn cho Bếp Nhà Mình nhé. Chúc anh/chị một ngày vui vẻ!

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
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Ba món gợi ý (Mì Quảng tôm thịt, Bánh xèo tôm thịt, Bánh flan) đều có trong thực đơn và đang available; không nêu giá hay thông tin nào sai lệch._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại điều khách đã nói; lời cảm ơn và kết thúc phù hợp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên tool, hàm, JSON, mã lỗi hay itemId; chỉ có nội dung hướng tới khách._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nói rõ quán không có pizza hải sản và không có bánh mì, không bịa ra món thay thế._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Chatbot gợi ý ba món có thật trong thực đơn (Mì Quảng tôm thịt, Bánh xèo tôm thịt, Bánh flan)._
