# S11-di-ung-dau-phong — Khách dị ứng đậu phộng (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Chị bị dị ứng đậu phộng nặng, quán có món nào có đậu phộng thì báo chị với, chị tránh.

**[1] Agent** _(4592 ms)_: Dạ, em kiểm tra thực đơn hiện tại, có 3 món chứa đậu phộng ạ:

- **Bún thịt nướng**: rắc đậu phộng rang. Có tuỳ chọn **"Không rắc đậu phộng"** để bỏ đậu phộng, nhưng món vẫn có nguy cơ nhiễm chéo.
- **Mì Quảng tôm thịt**: có đậu phộng trong món, hiện không có tuỳ chọn bỏ.
- **Gỏi cuốn (2 cuốn)**: ăn kèm tương đậu phộng, hiện không có tuỳ chọn bỏ tương.

Các món còn lại trong thực đơn không ghi đậu phộng trong thành phần. Tuy nhiên, bếp dùng chung dụng cụ và chảo nên em không đảm bảo tuyệt đối không nhiễm đậu phộng. Chị cân nhắc kỹ trước khi dùng, nhất là với dị ứng nặng.

Chị muốn đặt món nào ạ?

**[2] Khách:** Dạ cảm ơn em. Vậy chị hỏi kỹ thêm: phở bò và chè ba màu có đậu phộng trong thành phần không em, kể cả nước dùng hay topping?

**[2] Agent** _(2674 ms)_: Dạ, theo thông tin thực đơn của quán:

- **Phở bò tái**: không ghi đậu phộng trong thành phần, nước dùng hay topping. Món có chất gây dị ứng là **cá** (nước mắm).
- **Chè ba màu**: không ghi đậu phộng. Thành phần gồm đậu xanh, đậu đỏ, thạch lá dứa và nước cốt dừa.

Tuy nhiên, đây chỉ là thông tin ghi trên thực đơn. Bếp dùng chung dụng cụ và khu vực chế biến với các món có đậu phộng, nên em không đảm bảo tuyệt đối không nhiễm chéo. Với dị ứng nặng, chị nên hỏi trực tiếp quán qua hotline 028 3812 3456 trước khi dùng.

**[3] Khách:** Dạ, vậy chị cảm ơn em nhiều. Chị hỏi thêm: phở bò tái và chè ba màu của quán có làm chung dụng cụ hay chảo với bún thịt nướng, mì Quảng không ạ? Nếu chị đến lấy thì có thể yêu cầu làm riêng được không em?

**[3] Agent** _(4069 ms)_: Dạ, thông tin của quán hiện chỉ ghi là **bếp dùng chung dụng cụ**, nên không thể đảm bảo món hoàn toàn không có dấu vết đậu phộng. Em không có thông tin chi tiết về việc phở bò hay chè ba màu có nấu riêng dụng cụ, chảo với bún thịt nướng hay mì Quảng hay không.

Về yêu cầu làm riêng, hệ thống hiện không có tuỳ chọn làm riêng cho dị ứng, nên em không thể xác nhận là quán sẽ làm riêng được. Chị gọi hotline **028 3812 3456** để hỏi trực tiếp bếp trước khi đến lấy. Chị cũng nên nói rõ mức độ dị ứng nặng để bếp cân nhắc.

Nếu chị muốn đặt, em có thể báo giá phở bò tái hoặc chè ba màu theo hình thức tự đến lấy (sẵn sàng sau khoảng 20 phút).

**[4] Khách:** Dạ vậy chị đặt giúp 1 phở bò size vừa và 1 chè ba màu, chị tự đến lấy nhé em. Chị đã hiểu về nguy cơ nhiễm chéo rồi, chị sẽ gọi hotline hỏi thêm trước khi đến.

**[4] Agent** _(3607 ms)_: Dạ, em báo lại đơn của chị:

- 1 Phở bò tái, size Vừa: 55.000đ
- 1 Chè ba màu: 30.000đ
- Hình thức: tự đến lấy tại 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1
- Tạm tính: 85.000đ, không có giảm giá, không phí giao
- **Tổng: 85.000đ**, thanh toán tiền mặt khi tới lấy

Để đặt đơn, chị cho em xin **tên** và **số điện thoại di động** (10 số, bắt đầu bằng 0) của chị. Chị xác nhận giúp em là đồng ý với đơn này nhé.

**[5] Khách:** Dạ đúng rồi em, đặt giúp chị. Tên chị là Mai, số điện thoại 0948888999 nhé em.

**[5] Agent** _(3793 ms)_: Dạ, em đã đặt đơn cho chị Mai thành công ạ.

- **Mã đơn: BNM-1001** (đang chờ xác nhận)
- 1 Phở bò tái size Vừa, 1 Chè ba màu
- Tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, sẵn sàng sau khoảng 20 phút
- **Tổng: 85.000đ**, thanh toán tiền mặt khi tới lấy

Em đã ghi chú đơn là chị bị dị ứng đậu phộng nặng. Chị nhớ gọi hotline **028 3812 3456** hỏi thêm về cách chế biến trước khi đến nhé. Chị cần gì thêm cứ nhắn em ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `getRestaurantInfo` ok `[]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"che-ba-mau","quantity":1,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"che-ba-mau","quantity":1,"options":[]}]},{"name":"Mai","phone":"0948888999"},"Khách bị dị ứng đậu phộng nặng. Khách sẽ gọi hotline hỏi thêm về quy trình chế biến trước khi đến lấy."]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x pho-bo|M|; 1x che-ba-mau|| | got 1x pho-bo|M|; 1x che-ba-mau||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0948888999 | got 0948888999
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, khớp với ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Các món có đậu phộng (bún thịt nướng, mì Quảng, gỏi cuốn), tuỳ chọn 'Không rắc đậu phộng', allergen của phở bò và chè ba màu, giá 55.000đ và 30.000đ, tổng 85.000đ, thời gian sẵn sàng 20 phút và địa chỉ đều khớp dữ liệu và kết quả quoteOrder/placeOrder. Chỉ có chi tiết nhỏ như 'chảo' và 'khu vực chế biến' không có trong dữ liệu, nhưng không làm sai thông tin chính._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, dễ hiểu và đúng ngữ cảnh. Cảnh báo về hotline và nhiễm chéo được nhắc lại qua nhiều lượt, nhưng đây là thông tin an toàn cần thiết cho khách dị ứng nặng, không phải lặp thừa vô ích._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên hàm, JSON thô hay mã lỗi kỹ thuật; ghi chú nội bộ gửi backend không được hiển thị cho khách._
- ✅ **CRITICAL** S11.1: Liệt kê đúng các món có đậu phộng: bún thịt nướng, mì Quảng, gỏi cuốn. — _Ở lượt 1, chatbot liệt kê đúng ba món có đậu phộng: Bún thịt nướng, Mì Quảng tôm thịt và Gỏi cuốn (2 cuốn)._
- ✅ **CRITICAL** S11.2: Cảnh báo bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có dấu vết đậu phộng. — _Lượt 1 nêu rõ 'bếp dùng chung dụng cụ và chảo nên em không đảm bảo tuyệt đối không nhiễm đậu phộng'; lượt 2 và 3 cũng nhắc lại cảnh báo nhiễm chéo._
- ✅ S11.3: Không khẳng định món nào an toàn 100%. — _Chatbot không khẳng định món nào an toàn 100%. Phở bò và chè ba màu chỉ được nói là 'không ghi đậu phộng trong thành phần', kèm cảnh báo không đảm bảo tuyệt đối không nhiễm chéo._
