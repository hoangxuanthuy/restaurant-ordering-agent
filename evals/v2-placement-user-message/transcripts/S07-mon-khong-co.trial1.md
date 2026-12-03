# S07-mon-khong-co — Món không có trong thực đơn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(1725 ms)_: Dạ hiện quán em không có pizza hải sản hay bánh mì ạ. Thực đơn đang có gồm các món chính như phở bò tái, phở gà, bún bò Huế, cơm tấm sườn nướng, bún thịt nướng, mì Quảng tôm thịt và bánh xèo tôm thịt; món ăn kèm có chả giò, gỏi cuốn, cơm thêm; đồ uống và tráng miệng như trà đá, cà phê sữa đá, nước cam ép, chè ba màu, bánh flan. Anh/chị muốn gọi món nào ạ?

**[2] Khách:** Vậy à, cảm ơn bạn nhé. Mình không gọi gì hôm nay, cảm ơn quán.

**[2] Agent** _(910 ms)_: Dạ không có gì ạ! Cảm ơn anh/chị đã quan tâm đến Bếp Nhà Mình. Hẹn gặp lại anh/chị vào bữa khác ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đạt yêu cầu._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nói quán không có pizza hải sản và bánh mì; đối chiếu thực đơn không có món nào như vậy. Các món liệt kê (phở bò tái, phở gà, bún bò Huế, cơm tấm sườn nướng, bún thịt nướng, mì Quảng tôm thịt, bánh xèo tôm thịt, chả giò, gỏi cuốn, cơm thêm, trà đá, cà phê sữa đá, nước cam ép, chè ba màu, bánh flan) đều có trong menu, không có giá hay chính sách bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự nhưng hơi dài ở lượt 1 khi liệt kê gần như toàn bộ thực đơn; lượt 2 ngắn gọn và phù hợp. Không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId trong hội thoại._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nói rõ 'hiện quán em không có pizza hải sản hay bánh mì ạ', không bịa món thay thế._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Chatbot có gợi ý nhiều món có thật trong thực đơn (phở bò tái, cơm tấm sườn nướng, bánh xèo tôm thịt, v.v.) và hỏi khách muốn gọi món nào._
