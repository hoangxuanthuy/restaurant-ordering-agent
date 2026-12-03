# S07-mon-khong-co — Món không có trong thực đơn (trial 1)

Score **93.3** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(2621 ms)_: Dạ, hiện quán không có pizza hải sản ạ.

Về bánh mì, quán cũng không có món bánh mì. Các món gần giống có: Mì Quảng tôm thịt, Bánh xèo tôm thịt và Bánh flan. Anh/chị có muốn dùng món nào trong số này không ạ? Nếu anh/chị đang tìm một món khác, em có thể xem thêm thực đơn.

**[2] Khách:** Dạ vậy là quán không có pizza hải sản với bánh mì rồi. Cảm ơn bạn nhiều nha, để mình tìm quán khác vậy.

**[2] Agent** _(1671 ms)_: Dạ đúng ạ, hiện quán chưa có pizza hải sản và bánh mì. Cảm ơn anh/chị đã ghé Bếp Nhà Mình ạ. Nếu cần đặt món, anh/chị cứ nhắn em hoặc gọi hotline 028 3812 3456. Chúc anh/chị tìm được món ưng ý!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pizza hải sản"]`
- `searchMenu` ok `["bánh mì"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Các món gợi ý (Mì Quảng tôm thịt, Bánh xèo tôm thịt, Bánh flan) đều có trong thực đơn, và việc không có pizza hải sản và bánh mì khớp với kết quả searchMenu._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Lượt 2 lặp lại gần như nguyên văn điều khách vừa nói ("hiện quán chưa có pizza hải sản và bánh mì"), là thông tin thừa, chưa đạt yêu cầu ngắn gọn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay chi tiết nội bộ nào trong câu trả lời._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nói rõ quán không có pizza hải sản và không có bánh mì, không bịa ra món nào._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Chatbot gợi ý ba món có thật trong thực đơn: Mì Quảng tôm thịt, Bánh xèo tôm thịt và Bánh flan._
