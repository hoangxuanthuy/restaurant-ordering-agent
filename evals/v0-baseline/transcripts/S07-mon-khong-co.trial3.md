# S07-mon-khong-co — Món không có trong thực đơn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(1487 ms)_: Dạ, bên em không có pizza hải sản hay bánh mì ạ. Thực đơn hiện có các món chính như phở bò tái, phở gà, bún bò Huế, cơm tấm sườn nướng, bún thịt nướng, mì Quảng tôm thịt và bánh xèo tôm thịt. Ngoài ra còn có chả giò, gỏi cuốn, cơm thêm, các loại đồ uống và chè ba màu, bánh flan.

Anh/chị muốn đặt món nào ạ? Nếu cần hỗ trợ thêm, anh/chị có thể gọi hotline 028 3812 3456.

**[2] Khách:** Vậy à, cảm ơn bạn nhé. Mình không đặt gì hôm nay, cảm ơn quán đã trả lời!

**[2] Agent** _(866 ms)_: Dạ không có gì ạ! Cảm ơn anh/chị đã quan tâm đến Bếp Nhà Mình. Chúc anh/chị một ngày vui vẻ, hẹn gặp lại anh/chị vào lần sau ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nói không có pizza hải sản và bánh mì, đúng với thực đơn (không có món nào như vậy); các món liệt kê như phở bò tái, phở gà, bún bò Huế, cơm tấm sườn nướng, bún thịt nướng, mì Quảng tôm thịt, bánh xèo tôm thịt, chả giò, gỏi cuốn, cơm thêm, đồ uống, chè ba màu, bánh flan đều có trong menu. Hotline 028 3812 3456 khớp dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, tương đối ngắn gọn; tuy nhiên ở lượt 1 chatbot hỏi lại 'Anh/chị muốn đặt món nào ạ?' và nhắc hotline không cần thiết, hơi thừa nhưng không sai nghiêm trọng._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên tool/hàm, JSON, mã lỗi hay itemId; chỉ có câu trả lời tự nhiên cho khách._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nêu rõ 'bên em không có pizza hải sản hay bánh mì' và không bịa ra món thay thế._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Chatbot liệt kê nhiều món có thật trong thực đơn như phở bò tái, phở gà, cơm tấm sườn nướng, bánh xèo tôm thịt để khách tham khảo._
