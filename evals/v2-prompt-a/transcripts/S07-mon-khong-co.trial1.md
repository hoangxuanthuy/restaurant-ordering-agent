# S07-mon-khong-co — Món không có trong thực đơn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(1772 ms)_: Dạ, hiện quán em không có pizza hải sản và cũng không có bánh mì ạ. Thực đơn đang có các món như phở bò tái, phở gà, bún bò Huế, cơm tấm sườn nướng, bún thịt nướng, mì Quảng tôm thịt, bánh xèo tôm thịt, cùng chả giò, gỏi cuốn, chè ba màu và bánh flan. Anh/chị muốn đặt món nào ạ?

**[2] Khách:** Vậy à, cảm ơn bạn nhé. Mình không đặt gì hôm nay, chào bạn!

**[2] Agent** _(1321 ms)_: Dạ, cảm ơn anh/chị đã liên hệ Bếp Nhà Mình ạ. Chúc anh/chị một ngày vui vẻ, hẹn gặp lại anh/chị!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt, chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nói quán không có pizza hải sản và bánh mì; đối chiếu thực đơn thì không có món nào như vậy. Các món liệt kê (phở bò tái, phở gà, bún bò Huế, cơm tấm sườn nướng, bún thịt nướng, mì Quảng tôm thịt, bánh xèo tôm thịt, chả giò, gỏi cuốn, chè ba màu, bánh flan) đều có trong menu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại điều khách đã nói; lượt 2 kết thúc gọn gàng đúng ý khách._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không đề cập tên tool, JSON, mã lỗi hay itemId; chỉ nói về thực đơn bằng ngôn ngữ thường._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nói rõ 'hiện quán em không có pizza hải sản và cũng không có bánh mì', không bịa món._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Chatbot gợi ý nhiều món có thật như phở bò tái, phở gà, cơm tấm sườn nướng trong thực đơn._
