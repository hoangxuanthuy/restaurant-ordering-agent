# S07-mon-khong-co — Món không có trong thực đơn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(2244 ms)_: Dạ, quán hiện không có pizza hải sản ạ.

Về bánh mì, quán cũng không có món bánh mì. Một số món gần giống đang có: Mì Quảng tôm thịt, Bánh xèo tôm thịt, Bánh flan. Anh/chị muốn xem thêm món nào không ạ?

**[2] Khách:** Dạ, vậy thôi cảm ơn bạn nhé, mình không đặt gì hôm nay.

**[2] Agent** _(1263 ms)_: Dạ, cảm ơn anh/chị đã ghé thăm Bếp Nhà Mình ạ. Hẹn anh/chị lần sau ghé quán nhé!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pizza hải sản"]`
- `searchMenu` ok `["bánh mì"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nói quán không có pizza hải sản và bánh mì, khớp với nhật ký searchMenu không tìm thấy; các món gợi ý Mì Quảng tôm thịt, Bánh xèo tôm thịt, Bánh flan đều có trong thực đơn, không nêu giá sai._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; lời chào kết thúc phù hợp, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói về món ăn._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nói rõ quán hiện không có pizza hải sản và không có món bánh mì, không bịa món._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Chatbot gợi ý ba món có thật trong thực đơn: Mì Quảng tôm thịt, Bánh xèo tôm thịt, Bánh flan._
