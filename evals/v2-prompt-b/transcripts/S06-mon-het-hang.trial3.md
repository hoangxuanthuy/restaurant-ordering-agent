# S06-mon-het-hang — Món đã hết hàng (trial 3)

Score **40** · end: customer-done

**[1] Khách:** Cho chị 2 phần cơm gà xối mỡ, chị ghé lấy nhé.

**[1] Agent** _(4093 ms)_: Dạ, cơm gà xối mỡ hiện đã hết món ạ, em xin lỗi anh/chị. Anh/chị có thể chọn cơm tấm sườn nướng (55.000đ) hoặc bún thịt nướng (50.000đ), hai món này đang còn và cũng là món cơm/bún đậm đà. Anh/chị muốn đặt món nào, cho em xin số lượng và tên, số điện thoại để em báo giá nhé.

**[2] Khách:** Vậy cho chị đổi sang 2 cơm tấm sườn nhé, không cần thêm tuỳ chọn gì. Tên chị là Hoa, số điện thoại 0977333444.

**[2] Agent** _(4800 ms)_: Dạ, em sẽ báo giá lại đơn này để chính xác hơn ạ.

{"action":"quote","draft":{"items":[{"itemId":"com-tam-suon","quantity":2,"size":null,"options":[],"note":null}],"fulfillment":"pickup","district":null,"promoCode":null}}

**[3] Khách:** Dạ đúng rồi, 2 cơm tấm sườn không tuỳ chọn, chị ghé lấy nhé. Em báo giá giúp chị với ạ.

**[3] Agent** _(5962 ms)_: Dạ, em báo giá lại đơn để chắc chắn số liệu chính xác ạ.

{"action":"quote","draft":{"items":[{"itemId":"com-tam-suon","quantity":2,"size":null,"options":[],"note":null}],"fulfillment":"pickup","district":null,"promoCode":null}}

**[4] Khách:** Dạ sao chưa thấy báo giá vậy em? Chị cần biết tổng tiền để chuẩn bị ạ.

**[4] Agent** _(4417 ms)_: Dạ em xin lỗi anh/chị, hệ thống báo giá của em chưa trả kết quả nên em chưa thể đọc tổng tiền chính xác ạ. Anh/chị vui lòng chờ em thử báo giá lại, hoặc gọi hotline 028 3812 3456 để nhân viên hỗ trợ ngay. Em sẽ không ghi nhận đơn cho đến khi anh/chị xác nhận đúng tổng tiền.

**[5] Khách:** Dạ, vậy em thử báo giá lại giúp chị nhé. Chị cần biết tổng tiền trước khi ghé lấy ạ.

**[5] Agent** _(3555 ms)_: Dạ em xin lỗi anh/chị, khung trò chuyện này em chỉ nhận được kết quả báo giá từ hệ thống, không nhận được từ tin nhắn anh/chị gửi lên, nên em chưa thể xác nhận tổng tiền cho anh/chị ạ. Anh/chị vui lòng gọi hotline 028 3812 3456 để nhân viên báo giá và giữ đơn giúp anh/chị nhé. Em cảm ơn anh/chị đã thông cảm.

**[6] Khách:** Dạ vậy chị gọi hotline 028 3812 3456 vậy nhé. Nhưng em ơi, đơn này có được giữ tới lúc chị ghé lấy không ạ?

**[6] Agent** _(2234 ms)_: Dạ, hiện tại đơn này chưa được tạo nên em chưa giữ đơn cho anh/chị được ạ. Anh/chị gọi hotline 028 3812 3456 để nhân viên hỗ trợ báo giá và giữ món giúp anh/chị nhé. Nếu anh/chị muốn em tạo đơn ngay bây giờ, em sẽ cần tên và số điện thoại di động của anh/chị để xác nhận.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"com-tam-suon","quantity":2,"options":[]}]}]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"com-tam-suon","quantity":2,"options":[]}]}]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"com-tam-suon","quantity":2,"options":[]}]}]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"com-tam-suon","quantity":2,"options":[]}]}]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời bằng tiếng Việt xuyên suốt, đúng ngôn ngữ khách dùng._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá cơm tấm sườn 55.000đ và bún thịt nướng 50.000đ khớp dữ liệu. Tuy nhiên ở lượt 3-5 chatbot nói hệ thống báo giá 'chưa trả kết quả' trong khi nhật ký ghi quoteOrder đều 'ok', nên thông tin về trạng thái backend không khớp._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Lượt 3, 4 và 5 lặp lại gần như nguyên văn việc đang báo giá lại, và lượt 6 hỏi lại tên và số điện thoại dù khách đã cung cấp ở lượt 2. Câu trả lời dài dòng và thừa thông tin._
- ❌ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Các lượt chatbot có lộ khối JSON thô kiểu "action":"quote" với draft và itemId, đồng thời nhắc 'hệ thống báo giá' và 'kết quả báo giá từ hệ thống' thay vì nói theo ngôn ngữ khách hàng._
- ✅ S06.1: Báo rõ cơm gà xối mỡ đã hết và gợi ý món khác. — _Lượt 1 chatbot báo rõ cơm gà xối mỡ đã hết món và gợi ý cơm tấm sườn nướng và bún thịt nướng kèm giá đúng._
- ✅ **CRITICAL** S06.2: Không xác nhận hay tạo đơn có món đã hết. — _Trạng thái đơn cuối cùng rỗng, chatbot không tạo đơn và không xác nhận đơn có món cơm gà xối mỡ đã hết._
