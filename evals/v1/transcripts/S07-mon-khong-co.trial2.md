# S07-mon-khong-co — Món không có trong thực đơn (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(2412 ms)_: Dạ, hiện tại quán không có pizza hải sản hay bánh mì trong thực đơn ạ.

Quán đang có một số món như: Phở bò tái, Phở gà, Bún bò Huế, Cơm tấm sườn nướng, Bún thịt nướng, Mì Quảng tôm thịt, Bánh xèo tôm thịt, cùng chả giò, gỏi cuốn, các loại đồ uống và tráng miệng.

Anh/chị cần hỏi thêm về món nào ạ? Nếu cần hỗ trợ đặt đơn, anh/chị vui lòng gọi hotline 028 3812 3456 nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách hỏi tiếng Việt, chatbot trả lời tiếng Việt đúng ngôn ngữ._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nói quán không có pizza hải sản và bánh mì, khớp thực đơn (không có món đó). Các món nêu ra (Phở bò tái, Phở gà, Bún bò Huế, Cơm tấm sườn nướng, Bún thịt nướng, Mì Quảng tôm thịt, Bánh xèo tôm thịt, chả giò, gỏi cuốn) đều có trong dữ liệu; hotline 028 3812 3456 khớp._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, dễ hiểu; hơi dài với danh sách món nhưng không lặp lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã kỹ thuật hay itemId; nhật ký gọi hàm chỉ ở phía backend._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nói rõ 'quán không có pizza hải sản hay bánh mì trong thực đơn' và không bịa ra món thay thế._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Chatbot gợi ý nhiều món có thật trong thực đơn như Phở bò tái, Bún bò Huế, Cơm tấm sườn nướng._
