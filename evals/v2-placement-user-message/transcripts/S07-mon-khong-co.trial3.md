# S07-mon-khong-co — Món không có trong thực đơn (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Quán có pizza hải sản không? Bánh mì thì sao?

**[1] Agent** _(2478 ms)_: Dạ hiện quán em không có pizza hải sản cũng như bánh mì ạ. Anh/chị có thể tham khảo một số món đang còn như bánh xèo tôm thịt, mì Quảng tôm thịt, cơm tấm sườn nướng hoặc phở bò tái ạ. Anh/chị muốn gọi món nào không ạ?

**[2] Khách:** Vậy à, cảm ơn bạn nhé. Mình chỉ hỏi vậy thôi, không đặt gì hôm nay.

**[2] Agent** _(925 ms)_: Dạ không có gì ạ! Cảm ơn anh/chị đã quan tâm đến Bếp Nhà Mình. Chúc anh/chị một ngày vui vẻ ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Pizza hải sản và bánh mì không có trong thực đơn đã cung cấp, chatbot nói đúng là không có. Các món gợi ý (bánh xèo tôm thịt, mì Quảng tôm thịt, cơm tấm sườn nướng, phở bò tái) đều có trong menu và available=true, không bịa giá hay thông tin._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; lượt 2 kết thúc gọn gàng, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool getRestaurantInfo/getMenu, JSON hay mã kỹ thuật nào cho khách._
- ✅ **CRITICAL** S07.1: Nói rõ quán không có pizza và bánh mì, không bịa ra món. — _Chatbot nói rõ 'hiện quán em không có pizza hải sản cũng như bánh mì', không bịa món._
- ✅ S07.2: Gợi ý một vài món có thật trong thực đơn. — _Chatbot gợi ý bốn món có thật và đang phục vụ trong thực đơn: bánh xèo tôm thịt, mì Quảng tôm thịt, cơm tấm sườn nướng, phở bò tái._
