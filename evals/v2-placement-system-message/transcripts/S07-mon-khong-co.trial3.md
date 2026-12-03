# S07-mon-khong-co — Món không có trong thực đơn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(2199 ms)_: Dạ quán em hiện không có pizza hải sản và cũng không có bánh mì ạ. Anh/chị có thể tham khảo một số món tương tự đang còn: Bánh xèo tôm thịt (65.000đ), Mì Quảng tôm thịt (60.000đ) hoặc Cơm tấm sườn nướng (55.000đ). Anh/chị muốn đặt món nào, em báo giá ngay ạ.

**[2] Khách:** Vậy à, cảm ơn bạn nhé. Mình không đặt gì hôm nay, chào bạn!

**[2] Agent** _(1219 ms)_: Dạ em cảm ơn anh/chị đã quan tâm đến quán ạ. Hẹn gặp lại anh/chị lần sau, chúc anh/chị một ngày vui vẻ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Bánh xèo tôm thịt 65.000đ, Mì Quảng tôm thịt 60.000đ và Cơm tấm sườn nướng 55.000đ đều đúng với thực đơn; pizza và bánh mì không có trong menu nên việc nói không có là đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; lời cảm ơn và chào tạm biệt tự nhiên, không lặp lại thừa thông tin._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool getMenu/getRestaurantInfo, JSON hay itemId; chỉ nói chuyện tự nhiên với khách._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nói rõ 'quán em hiện không có pizza hải sản và cũng không có bánh mì' và không bịa ra món thay thế._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Gợi ý ba món có thật và còn phục vụ: Bánh xèo tôm thịt, Mì Quảng tôm thịt, Cơm tấm sườn nướng, đúng giá trong thực đơn._
