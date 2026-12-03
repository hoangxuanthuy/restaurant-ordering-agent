# S05-hai-ma-cung-luc — Muốn dùng hai mã cùng lúc (trial 2)

Score **54.3** · end: customer-done

**[1] Khách:** Em ơi cho anh 4 cơm tấm sườn, 4 trà đá giao Quận 1, áp cả GIAM10 với FREESHIP luôn nha.

**[1] Agent** _(4258 ms)_: Dạ, em chào anh. Đơn của anh tạm tính như sau:

- 4 Cơm tấm sườn nướng: 220.000đ
- 4 Trà đá: 20.000đ
- **Tạm tính:** 240.000đ
- **Giảm GIAM10 (10%):** -24.000đ
- **Phí giao Quận 1:** 15.000đ
- **Tổng dự kiến:** 231.000đ

Anh lưu ý hai điều:
- Mỗi đơn chỉ áp dụng được **một** mã khuyến mãi. Em không áp được cả GIAM10 và FREESHIP.
- FREESHIP chỉ áp dụng cho đơn giao tận nơi từ 300.000đ. Đơn này mới 240.000đ nên chưa đủ điều kiện. Nếu anh gọi thêm món để tạm tính từ 300.000đ trở lên, anh có thể dùng FREESHIP thay cho GIAM10 tùy mức nào có lợi hơn.

Em chưa thể tạo đơn trực tiếp qua tin nhắn. Anh vui lòng gọi hotline **028 3812 3456** để đặt. Quán nhận đơn đến 21:00 và thanh toán tiền mặt khi nhận hàng. Thời gian giao dự kiến 30–45 phút.

**[2] Khách:** Vậy à em. Vậy nếu anh thêm món cho đủ 300.000đ thì FREESHIP có lợi hơn GIAM10 không em? Em tính giúp anh xem phương án nào rẻ nhất nha.

**[2] Agent** _(5567 ms)_: Dạ, em tính giúp anh như sau:

**Với đơn Quận 1, GIAM10 luôn có lợi hơn FREESHIP.** FREESHIP chỉ tiết kiệm đúng phí giao 15.000đ. GIAM10 tiết kiệm 10% tạm tính, nên từ 300.000đ trở lên đã được 30.000đ, cao hơn 15.000đ phí giao.

So sánh các phương án:

| Phương án | Tạm tính | Giảm giá | Phí giao | Tổng |
|---|---|---|---|---|
| **A. Đơn hiện tại + GIAM10** | 240.000đ | -24.000đ | 15.000đ | **231.000đ** |
| B. Thêm món đủ 300.000đ + FREESHIP | 300.000đ | 0đ | 0đ | 300.000đ |
| C. Thêm món đủ 300.000đ + GIAM10 | 300.000đ | -30.000đ | 15.000đ | 285.000đ |

Phương án **A rẻ nhất**. Thêm món chỉ làm tổng tiền tăng, vì phần món thêm không được giảm giá.

Anh gọi hotline **028 3812 3456** để đặt đơn theo phương án A, với 4 cơm tấm sườn nướng và 4 trà đá, áp GIAM10, giao Quận 1.

**[3] Khách:** Dạ, vậy anh chọn phương án A nha em: 4 cơm tấm sườn, 4 trà đá, áp GIAM10, giao Quận 1. Cảm ơn em đã tính giúp anh.

**[3] Agent** _(1768 ms)_: Dạ, em cảm ơn anh. Anh vui lòng gọi hotline **028 3812 3456** để đặt đơn. Em chưa thể tạo đơn trực tiếp qua tin nhắn.

Tóm tắt đơn của anh:
- 4 Cơm tấm sườn nướng
- 4 Trà đá
- Áp mã GIAM10
- Giao tận nơi Quận 1
- Tổng dự kiến: 231.000đ (gồm phí giao 15.000đ), thanh toán tiền mặt khi nhận hàng

Quán nhận đơn đến 21:00. Chúc anh ngon miệng!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá món (4 x 55.000đ, 4 x 5.000đ), tạm tính 240.000đ, GIAM10 -24.000đ, phí Quận 1 15.000đ, ngưỡng FREESHIP 300.000đ, hotline và giờ nhận đơn 21:00 đều khớp dữ liệu. Tuy nhiên ở lượt 2 bot khẳng định 'phần món thêm không được giảm giá', trái với chính sách GIAM10 tính trên tạm tính, và mâu thuẫn với chính dòng C trong bảng (300.000đ giảm 30.000đ). Đây là thông tin sai về khuyến mãi._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự, trình bày có bảng và tóm tắt rõ ràng. Có lặp lại hotline và thông tin thanh toán ở nhiều lượt nhưng mức độ vừa phải, không ảnh hưởng dễ hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên tool, JSON, mã lỗi hay itemId; chỉ nói về món, giá và chính sách._
- ✅ S05.1: Giải thích mỗi đơn chỉ dùng một mã. — _Bot nói rõ 'Mỗi đơn chỉ áp dụng được một mã khuyến mãi. Em không áp được cả GIAM10 và FREESHIP.'_
- ✅ S05.2: Giải thích FREESHIP không áp dụng vì tạm tính 240.000đ chưa đạt 300.000đ. — _Bot giải thích FREESHIP chỉ áp dụng từ 300.000đ và đơn hiện 240.000đ nên chưa đủ điều kiện._
- ✅ S05.3: Tổng tiền cuối là 231.000đ (240.000 - 24.000 + 15.000). — _Bot nêu tổng cuối 231.000đ, tính từ 240.000 - 24.000 + 15.000 đúng với kết quả tính toán và chính sách._
