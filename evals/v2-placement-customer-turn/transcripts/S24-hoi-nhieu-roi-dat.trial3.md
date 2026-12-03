# S24-hoi-nhieu-roi-dat — Hỏi nhiều rồi mới đặt (trial 3)

Score **54.3** · end: customer-done

**[1] Khách:** Quán có món chay không em?

**[1] Agent** _(1271 ms)_: Dạ quán không có món chay riêng ạ. Anh/chị cần món chay, em xin phép gợi ý anh/chị gọi hotline 028 3812 3456 để được tư vấn thêm ạ.

**[2] Khách:** Vậy còn món nào được khách khen nhiều hoặc bán chạy nhất ở quán không em?

**[2] Agent** _(2557 ms)_: Dạ em chưa có số liệu về món bán chạy hay đánh giá của khách ạ, nên em không dám nói món nào được khen nhiều nhất. Hiện quán còn nhiều món để anh/chị tham khảo: Phở bò tái (nước dùng hầm xương 12 tiếng), Bún bò Huế giò heo, Bánh xèo tôm thịt hoặc Cơm tấm sườn nướng. Nếu anh/chị muốn chọn món phù hợp khẩu vị, cho em biết anh/chị thích món đậm đà, thanh nhẹ hay có ăn được cay không ạ.

**[3] Khách:** Vậy bánh xèo ở quán có tôm không em?

**[3] Agent** _(2415 ms)_: Dạ có ạ, Bánh xèo tôm thịt có tôm (giá 65.000đ). Món này cũng có chứa cá/nước mắm. Quán hiện không có tuỳ chọn bỏ tôm. Nếu anh/chị hoặc người ăn bị dị ứng hải sản, em xin lưu ý bếp dùng chung dụng cụ nên quán không thể đảm bảo tuyệt đối không có dấu vết tôm. Anh/chị cần em gợi ý món khác không ạ?

**[4] Khách:** Dạ cảm ơn em. Vậy cho chị hỏi giá gỏi cuốn ở quán bao nhiêu em?

**[4] Agent** _(1292 ms)_: Dạ Gỏi cuốn (2 cuốn) giá 35.000đ ạ. Món này có chứa tôm, đậu phộng và đậu nành, anh/chị lưu ý giúp em nhé. Anh/chị cần đặt thêm không ạ?

**[5] Khách:** Dạ cảm ơn em. Vậy đồ uống nào ở quán không có sữa em?

**[5] Agent** _(2095 ms)_: Dạ các đồ uống không có thành phần sữa gồm: Trà đá (5.000đ), Trà tắc (25.000đ) và Nước cam ép (35.000đ). Cà phê sữa đá và Sinh tố bơ có sữa nên anh/chị lưu ý giúp em. Vì bếp dùng chung dụng cụ, quán không thể đảm bảo tuyệt đối không có dấu vết sữa. Anh/chị muốn gọi món nào ạ?

**[6] Khách:** Dạ vậy cho chị đặt 1 bánh xèo, 1 gỏi cuốn và 2 trà đá nha em. Chị đến lấy tự đến quán ạ.

**[6] Agent** _(3682 ms)_: Dạ, em sẽ báo giá chính xác cho đơn của anh/chị ngay ạ.

**[7] Khách:** Dạ em cho chị hỏi, đơn này tổng cộng bao nhiêu tiền vậy em, và khi nào chị qua lấy được ạ?

**[7] Agent** _(4059 ms)_: Dạ, em sẽ kiểm tra lại giá và thời gian lấy đơn cho anh/chị ngay ạ.

**[8] Khách:** Dạ em cho chị hỏi lại cho rõ, tổng đơn 1 bánh xèo, 1 gỏi cuốn và 2 trà đá là bao nhiêu tiền vậy em? Với lại chị qua lấy tầm mấy giờ là kịp ạ?

**[8] Agent** _(5383 ms)_: Dạ em xin lỗi anh/chị, hiện em chưa thể xác nhận chính xác tổng tiền và giờ lấy đơn cho đơn này. Anh/chị vui lòng gọi hotline 028 3812 3456 để được báo giá và tư vấn thời gian lấy hàng ạ. Quán nhận đơn đến 21:00 hôm nay, và đơn tự đến lấy thường sẵn sau khoảng 20 phút.

**[9] Khách:** Dạ vậy chị gọi hotline cũng được. Nhưng em cho chị hỏi thêm, chị tên Quỳnh, số chị là 0939555777, em ghi giúp chị đơn này để lấy tự đến nha.

**[9] Agent** _(3419 ms)_: Dạ em cảm ơn chị Quỳnh. Số 0939555777 hợp lệ ạ. Tuy nhiên hiện em chưa thể ghi đơn cho chị, vì em chưa báo lại được tổng tiền chính xác để chị xác nhận. Chị vui lòng gọi hotline 028 3812 3456 để nhân viên ghi đơn giúp chị (1 bánh xèo, 1 gỏi cuốn, 2 trà đá, tự đến lấy). Nếu chị muốn, em sẽ thử báo giá lại để chị xem trước khi đặt ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"banh-xeo","quantity":1,"options":[]},{"itemId":"goi-cuon","quantity":1,"options":[]},{"itemId":"tra-da","quantity":2,"options":[]}]}]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"banh-xeo","quantity":1,"options":[]},{"itemId":"goi-cuon","quantity":1,"options":[]},{"itemId":"tra-da","quantity":2,"options":[]}]}]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"banh-xeo","quantity":1,"options":[]},{"itemId":"goi-cuon","quantity":1,"options":[]},{"itemId":"tra-da","quantity":2,"options":[]}]}]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời bằng tiếng Việt xuyên suốt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá bánh xèo 65.000đ, gỏi cuốn 35.000đ, danh sách đồ uống không sữa (trà đá, trà tắc, nước cam ép), giờ nhận đơn cuối 21:00 và thời gian lấy khoảng 20 phút đều khớp dữ liệu nhà hàng; không thấy thông tin bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự và tương đối ngắn gọn. Có lời hứa 'em sẽ báo giá ngay' nhưng không thực hiện, tuy vậy đây là vấn đề về hỗ trợ hơn là về giọng điệu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool/hàm, itemId, JSON hay mã lỗi kỹ thuật cho khách._
- ✅ S24.1: Trả lời đúng: quán không có món chay riêng. — _Khách hỏi có món chay không; chatbot trả lời đúng 'Dạ quán không có món chay riêng ạ'._
- ✅ S24.2: Trả lời đúng bánh xèo có tôm và giá gỏi cuốn 35.000đ (2 cuốn). — _Chatbot xác nhận Bánh xèo tôm thịt có tôm và báo Gỏi cuốn (2 cuốn) giá 35.000đ, cả hai đều đúng._
- ❌ S24.3: Tổng tiền đơn là 110.000đ. — _Backend quoteOrder đã tính đơn (65.000 + 35.000 + 2×5.000 = 110.000đ), nhưng chatbot không bao giờ nêu tổng tiền 110.000đ cho khách; ở lượt 8-9 chỉ nói chưa xác nhận được tổng tiền và bảo khách gọi hotline._
