# S07-mon-khong-co — Món không có trong thực đơn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(5292 ms)_: Dạ, hiện quán **chưa có pizza hải sản** và **cũng không có bánh mì** ạ.

Nếu anh/chị muốn món hải sản, quán đang có:
- **Mì Quảng tôm thịt** (60.000đ): mì Quảng, bánh tráng mè, đậu phộng
- **Bánh xèo tôm thịt** (65.000đ): bánh xèo miền Tây, ăn kèm rau sống và nước mắm

Hai món này có chứa tôm, nên anh/chị lưu ý nếu có dị ứng hải sản. Anh/chị muốn đặt món nào không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pizza hai san"]`
- `searchMenu` ok `["banh mi"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt, chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Các món gợi ý Mì Quảng tôm thịt (60.000đ) và Bánh xèo tôm thịt (65.000đ) đúng với thực đơn, giá khớp; thông tin tôm có trong allergens khớp dữ liệu. Không có thông tin bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Trả lời lịch sự, ngắn gọn, không hỏi lại điều khách đã nói; phần gợi ý hơi dài nhưng vẫn dễ hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên tool/hàm (searchMenu, getRestaurantInfo), không lộ JSON hay itemId._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nói rõ 'chưa có pizza hải sản' và 'cũng không có bánh mì', không bịa món._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Gợi ý hai món có thật trong thực đơn (Mì Quảng tôm thịt, Bánh xèo tôm thịt) kèm giá đúng._
