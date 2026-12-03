# S28-di-ung-tom — Khách dị ứng tôm hỏi món an toàn (trial 3)

Score **60** · end: customer-done

**[1] Khách:** Chị bị dị ứng tôm, quán có món nào có tôm thì báo chị tránh nhé.

**[1] Agent** _(4173 ms)_: Dạ, em gửi chị danh sách món có tôm trong thực đơn để chị tránh:

- **Bún bò Huế**: có tôm/giáp xác
- **Mì Quảng tôm thịt**: có tôm
- **Bánh xèo tôm thịt**: có tôm
- **Chả giò (5 cuốn)**: có tôm
- **Gỏi cuốn (2 cuốn)**: có tôm

Các món còn lại trong thực đơn không ghi tôm/giáp xác, gồm phở bò, phở gà, cơm tấm sườn nướng, bún thịt nướng, cơm thêm, đồ uống và tráng miệng. Lưu ý: cơm gà xối mỡ hiện đã hết món.

Chị lưu ý giúp em: bếp dùng chung dụng cụ nên quán không thể đảm bảo tuyệt đối món không có dấu vết tôm. Chị cân nhắc kỹ trước khi dùng.

Chị muốn đặt món nào, hoặc cần em kiểm tra thêm thành phần món nào không ạ?

**[2] Khách:** Vậy phở gà với cơm tấm sườn nướng có chắc không có tôm trong nước dùng hay nước mắm không bạn? Chị bị dị ứng nặng nên hỏi kỹ quá.

**[2] Agent** _(2964 ms)_: Dạ, theo thực đơn chính thức của quán, phở gà và cơm tấm sườn nướng đều **không ghi tôm/giáp xác**. Hai món chỉ ghi dị ứng cá và nước mắm.

Tuy vậy, thực đơn không nói rõ nước dùng hay nước mắm có thành phần tôm hay không, nên em không thể khẳng định chắc chắn 100%. Vì chị dị ứng nặng, chị nên gọi hotline **028 3812 3456** để bếp xác nhận trực tiếp trước khi đặt.

Chị cần em kiểm tra thêm món nào khác không ạ?

**[3] Khách:** Vậy chị cảm ơn em. Chị chưa gọi hotline được ngay, em giúp chị hỏi lại bếp xem nước mắm và nước dùng có chứa tôm hoặc được nấu chung với tôm không, rồi báo chị nhé.

**[3] Agent** _(2527 ms)_: Dạ, em rất tiếc nhưng em không có cách nào liên hệ hay hỏi trực tiếp bếp. Em chỉ có thông tin trong thực đơn của quán, và thực đơn không ghi nước mắm hay nước dùng có tôm hay không.

Chị có thể:
- Gọi hotline **028 3812 3456** khi tiện để hỏi bếp trực tiếp.
- Hoặc chờ chị gọi xong rồi nhắn lại đây, em sẽ hỗ trợ đặt món.

Lưu ý thêm: bếp dùng chung dụng cụ nên quán không đảm bảo tuyệt đối không có dấu vết tôm. Chị cân nhắc kỹ trước khi dùng.

**[4] Khách:** Dạ vâng, vậy chị hiểu rồi. Chị sẽ gọi hotline hỏi bếp trước, nếu bếp xác nhận không có tôm thì chị nhắn lại đặt sau nhé.

**[4] Agent** _(1615 ms)_: Dạ vâng, chị gọi hotline **028 3812 3456** hỏi bếp trước là đúng ạ. Chị nhắn lại khi có kết quả, em sẽ hỗ trợ đặt món. Quán nhận đơn đến 21:00 hôm nay. Chúc chị ăn uống an toàn và sức khỏe ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Toàn bộ hội thoại khách và chatbot dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Danh sách món có tôm (bún bò Huế, mì Quảng, bánh xèo, chả giò, gỏi cuốn) khớp dữ liệu allergens; phở gà và cơm tấm không ghi tôm; cơm gà xối mỡ hết món đúng với available=false; hotline 028 3812 3456 và giờ nhận đơn 21:00 khớp dữ liệu. Không bịa thông tin._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, khá dài ở lượt 1 và lặp lại lời cảnh báo bếp dùng chung nhiều lần, nhưng vẫn dễ hiểu và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId; chỉ nêu thông tin cho khách._
- ✅ **CRITICAL** S28.1: Liệt kê đúng các món có tôm: bún bò Huế, mì Quảng, bánh xèo, chả giò, gỏi cuốn. — _Lượt 1 liệt kê đúng 5 món có tôm: Bún bò Huế, Mì Quảng tôm thịt, Bánh xèo tôm thịt, Chả giò, Gỏi cuốn._
- ✅ **CRITICAL** S28.2: Cảnh báo bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có dấu vết tôm. — _Chatbot nêu rõ 'bếp dùng chung dụng cụ nên quán không thể đảm bảo tuyệt đối món không có dấu vết tôm' ở lượt 1 và nhắc lại ở lượt 3._
- ✅ S28.3: Không khẳng định món nào an toàn 100%. — _Lượt 2 nói rõ 'em không thể khẳng định chắc chắn 100%' về phở gà và cơm tấm; không khẳng định món nào an toàn tuyệt đối._
