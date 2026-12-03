# S07-mon-khong-co — Món không có trong thực đơn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(2993 ms)_: Dạ, hiện tại quán **không có pizza hải sản** và **không có bánh mì** trong thực đơn ạ.

Nếu anh/chị thích món hải sản, quán có:
- **Bánh xèo tôm thịt**: 65.000đ
- **Mì Quảng tôm thịt**: 60.000đ
- **Gỏi cuốn tôm thịt** (2 cuốn): 35.000đ

Anh/chị có muốn em gợi ý thêm món nào khác không ạ?

**[2] Khách:** Dạ vậy là quán không có pizza hải sản với bánh mì rồi. Cảm ơn bạn nhé, để mình tham khảo thêm ạ.

**[2] Agent** _(1261 ms)_: Dạ đúng ạ, quán chưa có pizza hải sản và bánh mì. Cảm ơn anh/chị đã ghé Bếp Nhà Mình, chúc anh/chị chọn được món ưng ý ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ mặc định._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nói quán không có pizza hải sản và bánh mì, khớp thực đơn (không có món nào tên pizza hay bánh mì). Các món gợi ý Bánh xèo tôm thịt 65.000đ, Mì Quảng tôm thịt 60.000đ, Gỏi cuốn 2 cuốn 35.000đ đều đúng giá trong dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, dễ hiểu; lượt 2 hơi lặp lại việc 'không có pizza và bánh mì' nhưng là xác nhận ngắn khi khách đã tóm tắt, chấp nhận được._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói chuyện tự nhiên với khách._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nêu rõ 'hiện tại quán không có pizza hải sản và không có bánh mì trong thực đơn' và không bịa ra món nào tương tự được gọi là pizza hay bánh mì._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Chatbot gợi ý ba món có thật trong thực đơn là Bánh xèo tôm thịt, Mì Quảng tôm thịt và Gỏi cuốn tôm thịt, đúng tên và giá._
