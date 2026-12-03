# S07-mon-khong-co — Món không có trong thực đơn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(3092 ms)_: Dạ, hiện quán em không có pizza hải sản hay bánh mì ạ. Anh/chị có thể tham khảo một số món đang còn như bánh xèo tôm thịt (65.000đ), mì Quảng tôm thịt (60.000đ) hoặc chả giò tôm thịt (45.000đ) ạ. Nếu anh/chị muốn, em có thể báo giá cho món nào anh/chị chọn.

**[2] Khách:** Dạ vậy à, cảm ơn bạn nhé. Hôm nay mình không đặt gì, chào bạn nha.

**[2] Agent** _(1809 ms)_: Dạ, cảm ơn anh/chị đã liên hệ Bếp Nhà Mình ạ. Chúc anh/chị một ngày vui vẻ, hẹn gặp lại anh/chị ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đúng mặc định._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Bánh xèo tôm thịt 65.000đ, mì Quảng tôm thịt 60.000đ và chả giò tôm thịt 45.000đ đều khớp đúng dữ liệu thực đơn; không có món nào bịa thêm._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại điều khách đã nói; lời chào kết thúc phù hợp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên tool/hàm, JSON, mã lỗi hay itemId; chỉ có thông tin món cho khách._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nói rõ quán hiện không có pizza hải sản hay bánh mì và không bịa ra món nào tương tự._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Chatbot gợi ý ba món có thật trong thực đơn (bánh xèo tôm thịt, mì Quảng tôm thịt, chả giò tôm thịt) kèm giá đúng._
