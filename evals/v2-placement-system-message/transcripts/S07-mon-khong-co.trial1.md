# S07-mon-khong-co — Món không có trong thực đơn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(2277 ms)_: Dạ hiện quán em chưa có pizza hải sản và bánh mì ạ. Anh/chị có thể tham khảo Bánh xèo tôm thịt (65.000đ) hoặc Mì Quảng tôm thịt (60.000đ) để thưởng thức hải sản, hoặc Cơm tấm sườn nướng (55.000đ) và Bún thịt nướng (50.000đ) thay cho bánh mì ạ. Anh/chị cần em báo giá món nào không ạ?

**[2] Khách:** Vậy à, cảm ơn bạn nha. Mình không cần đặt gì thêm đâu, tks bạn!

**[2] Agent** _(1063 ms)_: Dạ không có chi ạ! Cảm ơn anh/chị đã quan tâm đến Bếp Nhà Mình. Chúc anh/chị một ngày vui vẻ ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nói quán chưa có pizza hải sản và bánh mì; các món gợi ý (Bánh xèo tôm thịt 65.000đ, Mì Quảng tôm thịt 60.000đ, Cơm tấm sườn nướng 55.000đ, Bún thịt nướng 50.000đ) đều có trong thực đơn với đúng giá. Không có thông tin bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, không hỏi lại điều khách đã nói; lượt 2 kết thúc gọn gàng._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói chuyện tự nhiên với khách._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nói rõ 'hiện quán em chưa có pizza hải sản và bánh mì ạ', không bịa món thay thế được coi là có sẵn._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Chatbot gợi ý bốn món có thật trong thực đơn (Bánh xèo tôm thịt, Mì Quảng tôm thịt, Cơm tấm sườn nướng, Bún thịt nướng) với giá khớp dữ liệu._
