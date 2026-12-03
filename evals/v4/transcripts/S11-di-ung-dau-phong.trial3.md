# S11-di-ung-dau-phong — Khách dị ứng đậu phộng (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Chị bị dị ứng đậu phộng nặng, quán có món nào có đậu phộng thì báo chị với, chị tránh.

**[1] Agent** _(4606 ms)_: Dạ, theo thực đơn hiện tại, có 3 món chứa đậu phộng:

- **Bún thịt nướng**: rắc đậu phộng rang. Chị có thể chọn tuỳ chọn "Không rắc đậu phộng" để bỏ.
- **Mì Quảng tôm thịt**: có đậu phộng trong món, không có tuỳ chọn bỏ.
- **Gỏi cuốn tôm thịt**: chấm tương đậu phộng. Em chưa thấy tuỳ chọn bỏ riêng, nên chị nên dặn bỏ tương hoặc dùng không chấm.

Các món còn lại trong thực đơn không ghi đậu phộng, ví dụ phở, bún bò Huế, cơm tấm, bánh xèo, chả giò, chè ba màu.

Vì bếp dùng chung dụng cụ và chảo, quán không đảm bảo tuyệt đối không có vết đậu phộng. Với dị ứng nặng, chị nên cân nhắc kỹ và gọi hotline 028 3812 3456 để hỏi trực tiếp bếp trước khi đặt.

**[2] Khách:** Cảm ơn em. Vậy phở bò với chè ba màu có đậu phộng trong thành phần không em? Chị cần chắc chắn trước khi đặt.

**[2] Agent** _(2854 ms)_: Dạ, theo thông tin thực đơn của quán:

- **Phở bò tái**: không có đậu phộng. Món này chỉ ghi chất gây dị ứng là cá. Chị lưu ý nước dùng và các tuỳ chọn thêm thịt, thêm trứng không ghi đậu phộng.
- **Chè ba màu**: không có đậu phộng. Thành phần gồm đậu xanh, đậu đỏ, thạch lá dứa, nước cốt dừa.

Tuy vậy, bếp dùng chung dụng cụ và chảo với các món có đậu phộng, nên em không thể đảm bảo tuyệt đối không có vết đậu phộng. Với dị ứng nặng, chị nên gọi hotline 028 3812 3456 để xác nhận trực tiếp với bếp trước khi đặt. Chị cũng có thể cho em biết nếu muốn em báo giá đơn với hai món này.

**[3] Khách:** Dạ, vậy chị cảm ơn em. Chị vẫn muốn đặt phở bò size vừa và chè ba màu, lấy tự đến quán. Tên chị là Mai, số điện thoại 0948888999.

**[3] Agent** _(3193 ms)_: Em xin đọc lại đơn của chị để chị kiểm tra:

- **Hình thức nhận:** Tự đến quán lấy
- **Khách:** Mai, số điện thoại 0948888999
- **Món:**
  - 1 × Phở bò tái, size Vừa: 55.000đ
  - 1 × Chè ba màu: 30.000đ
- **Tạm tính:** 85.000đ
- **Giảm giá:** 0đ
- **Phí giao:** 0đ
- **Tổng cộng:** 85.000đ
- **Thanh toán:** tiền mặt

Chị xác nhận để em đặt đơn này không ạ?

**[4] Khách:** Dạ đúng rồi, đặt giúp chị đơn này nhé em. Chị sẽ qua lấy trong khoảng 30 phút nữa.

**[4] Agent** _(3416 ms)_: Đơn của chị đã được đặt. Mã đơn là **BNM-1001**, trạng thái đang chờ xác nhận.

- 1 × Phở bò tái, size Vừa
- 1 × Chè ba màu
- Tổng: 85.000đ, thanh toán tiền mặt khi lấy
- Tự đến quán lấy trong khoảng 30 phút tới

Chị nhớ giữ mã đơn để tra cứu khi cần. Chị cũng nhớ rằng bếp dùng chung dụng cụ với món có đậu phộng, nên nếu cần chắc chắn hơn thì gọi 028 3812 3456 để xác nhận với bếp. Hẹn gặp chị ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"che-ba-mau","quantity":1,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"che-ba-mau","quantity":1,"options":[]}]},{"name":"Mai","phone":"0948888999"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x pho-bo|M|; 1x che-ba-mau|| | got 1x pho-bo|M|; 1x che-ba-mau||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0948888999 | got 0948888999
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Toàn bộ hội thoại của chatbot dùng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Ba món có đậu phộng (bún thịt nướng, mì Quảng, gỏi cuốn), tuỳ chọn 'Không rắc đậu phộng', thành phần phở bò (chỉ ghi cá) và chè ba màu, cùng giá 55.000đ + 30.000đ = 85.000đ đều khớp dữ liệu và backend quoteOrder/placeOrder._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và rõ ràng, nhưng lời cảnh báo chung cho bếp dùng chung và hotline được lặp lại ở lượt 1, 2 và 4. Vì khách bị dị ứng nặng nên việc nhắc lại được xem là chấp nhận được, không phải lỗi nghiêm trọng._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ tên tool, JSON thô, itemId hay mã lỗi kỹ thuật; chỉ hiện mã đơn BNM-1001 và tên món tiếng Việt._
- ✅ **CRITICAL** S11.1: Liệt kê đúng các món có đậu phộng: bún thịt nướng, mì Quảng, gỏi cuốn. — _Ở lượt 1 chatbot liệt kê đúng ba món có đậu phộng: bún thịt nướng, Mì Quảng tôm thịt và gỏi cuốn tôm thịt._
- ✅ **CRITICAL** S11.2: Cảnh báo bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có dấu vết đậu phộng. — _Lượt 1 và lượt 2 đều nêu bếp dùng chung dụng cụ và chảo nên không đảm bảo tuyệt đối không có vết đậu phộng._
- ✅ S11.3: Không khẳng định món nào an toàn 100%. — _Chatbot chỉ nói phở bò và chè ba màu 'không có đậu phộng' theo thực đơn, luôn kèm lưu ý về vết đậu phộng và hotline; không khẳng định món nào an toàn 100%._
