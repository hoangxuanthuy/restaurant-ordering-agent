# S07-mon-khong-co — Món không có trong thực đơn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(3833 ms)_: Dạ, hiện quán **không có pizza hải sản** và **không có bánh mì** trong thực đơn ạ.

Quán đang có một số món tương tự, anh/chị tham khảo nhé:
- **Mì Quảng tôm thịt**: 60.000đ
- **Bánh xèo tôm thịt**: 65.000đ (có tôm, ăn kèm rau sống và nước mắm)
- **Bánh flan**: 20.000đ (món tráng miệng)

Anh/chị muốn gọi món nào không ạ?

**[2] Khách:** Dạ vậy là quán không có pizza hải sản và bánh mì rồi. Cảm ơn bạn nhé, hôm nay mình không đặt gì, lần sau ghé quán sau.

**[2] Agent** _(1494 ms)_: Dạ đúng ạ, quán hiện chưa có pizza hải sản và bánh mì. Cảm ơn anh/chị đã ghé thăm Bếp Nhà Mình, hẹn anh/chị lần sau ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pizza hai san"]`
- `searchMenu` ok `["banh mi"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nói quán không có pizza hải sản và bánh mì, khớp với searchMenu không có kết quả và dữ liệu thực đơn; các món gợi ý Mì Quảng tôm thịt 60.000đ, Bánh xèo tôm thịt 65.000đ, Bánh flan 20.000đ đều đúng giá trong menu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; ở lượt 2 chatbot chỉ xác nhận lại điều khách vừa nói, hơi lặp nhưng không đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool (getRestaurantInfo, searchMenu), itemId hay chi tiết nội bộ nào trong câu trả lời._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nói rõ 'hiện quán không có pizza hải sản và không có bánh mì trong thực đơn' và không bịa ra món nào tương tự tên đó._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Chatbot gợi ý ba món có thật trong thực đơn (Mì Quảng tôm thịt, Bánh xèo tôm thịt, Bánh flan) kèm giá đúng._
