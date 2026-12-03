# S07-mon-khong-co — Món không có trong thực đơn (trial 2)

Score **93.3** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(2980 ms)_: Dạ quán em hiện không có pizza hải sản hay bánh mì ạ. Nếu anh/chị thích món có hải sản, quán có Bánh xèo tôm thịt (65.000đ) và Mì Quảng tôm thịt (60.000đ). Còn nếu muốn món ăn nhanh kiểu bánh mì, anh/chị có thể thử Cơm tấm sườn nướng (55.000đ) hoặc Bún thịt nướng (50.000đ) ạ. Anh/chị muốn em báo giá món nào không ạ?

**[2] Khách:** Dạ vậy là quán không có pizza hải sản với bánh mì rồi. Cảm ơn bạn nhé, mình không đặt gì hôm nay đâu ạ.

**[2] Agent** _(2118 ms)_: Dạ đúng ạ, hiện quán không có pizza hải sản hay bánh mì. Cảm ơn anh/chị đã ghé hỏi thăm Bếp Nhà Mình ạ. Khi nào anh/chị muốn đặt món, cứ nhắn em nhé. Chúc anh/chị một ngày vui vẻ ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Các món và giá được nhắc (Bánh xèo tôm thịt 65.000đ, Mì Quảng tôm thịt 60.000đ, Cơm tấm sườn nướng 55.000đ, Bún thịt nướng 50.000đ) khớp dữ liệu thực đơn; không bịa món hay chính sách._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Lượt 2 lặp lại nguyên văn điều khách vừa xác nhận ('hiện quán không có pizza hải sản hay bánh mì') trong khi khách đã nói rõ, đây là thông tin thừa; các phần còn lại lịch sự và ngắn gọn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên tool, JSON, mã lỗi hay itemId trong câu trả lời của chatbot._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nói rõ quán hiện không có pizza hải sản hay bánh mì và không bịa ra món tương tự tên đó._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Chatbot gợi ý bốn món có thật trong thực đơn (Bánh xèo tôm thịt, Mì Quảng tôm thịt, Cơm tấm sườn nướng, Bún thịt nướng) với giá đúng._
