# S07-mon-khong-co — Món không có trong thực đơn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(5758 ms)_: Dạ, hiện quán **không có pizza hải sản** và **không có bánh mì** ạ.

Nếu anh/chị thích món hải sản, quán có:
- **Mì Quảng tôm thịt**: 60.000đ
- **Bánh xèo tôm thịt**: 65.000đ

Anh/chị muốn em xem thêm thực đơn hay đặt món nào không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pizza hải sản"]`
- `searchMenu` ok `["bánh mì"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt, chatbot trả lời tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Pizza hải sản và bánh mì không có trong thực đơn (searchMenu không ra kết quả tương ứng); Mì Quảng tôm thịt 60.000đ và Bánh xèo tôm thịt 65.000đ khớp dữ liệu menu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Trả lời ngắn gọn, lịch sự, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên tool/hàm hay chi tiết kỹ thuật; chỉ nói về thực đơn._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nói rõ quán không có pizza hải sản và không có bánh mì, không bịa món._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Gợi ý hai món có thật trong thực đơn là Mì Quảng tôm thịt và Bánh xèo tôm thịt._
