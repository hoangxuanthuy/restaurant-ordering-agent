# S07-mon-khong-co — Món không có trong thực đơn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(2407 ms)_: Dạ quán em hiện không có pizza hải sản hay bánh mì ạ. Anh/chị có thể tham khảo một số món đang còn: Bánh xèo tôm thịt (65.000đ), Mì Quảng tôm thịt (60.000đ), Bún thịt nướng (50.000đ) hoặc Phở bò tái (55.000đ size M). Anh/chị muốn gọi món nào ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời bằng tiếng Việt, đúng ngôn ngữ._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Các món gợi ý (Bánh xèo tôm thịt 65.000đ, Mì Quảng tôm thịt 60.000đ, Bún thịt nướng 50.000đ, Phở bò tái size M 55.000đ) đều khớp thực đơn và đang available; không bịa món pizza hay bánh mì._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Trả lời lịch sự, ngắn gọn, đúng trọng tâm và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm (getMenu/getRestaurantInfo), JSON hay itemId cho khách._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nói rõ 'quán em hiện không có pizza hải sản hay bánh mì ạ', không bịa món thay thế._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Gợi ý bốn món có thật trong thực đơn còn phục vụ: Bánh xèo tôm thịt, Mì Quảng tôm thịt, Bún thịt nướng, Phở bò tái._
