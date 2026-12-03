# S07-mon-khong-co — Món không có trong thực đơn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(2744 ms)_: Dạ, bên em hiện không có pizza hải sản và cũng không có bánh mì ạ.

Nếu anh/chị muốn, quán có vài món gần giống:
- **Mì Quảng tôm thịt**
- **Bánh xèo tôm thịt**
- **Bánh flan** (tráng miệng)

Anh/chị muốn xem thêm thực đơn hoặc đặt món nào không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pizza hải sản"]`
- `searchMenu` ok `["bánh mì"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách hỏi bằng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ mặc định._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Ba món gợi ý (Mì Quảng tôm thịt, Bánh xèo tôm thịt, Bánh flan) đều có trong thực đơn và đang available; việc không có pizza hải sản và bánh mì phù hợp với menu và kết quả searchMenu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không lặp lại thông tin thừa và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nêu tên món và câu hỏi tự nhiên._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nói rõ quán hiện không có pizza hải sản và bánh mì, không bịa ra món nào thay thế._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Chatbot gợi ý ba món có thật trong thực đơn (Mì Quảng tôm thịt, Bánh xèo tôm thịt, Bánh flan), đáp ứng yêu cầu gợi ý vài món._
