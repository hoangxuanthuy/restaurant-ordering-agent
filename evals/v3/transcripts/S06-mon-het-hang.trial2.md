# S06-mon-het-hang — Món đã hết hàng (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Cho chị 2 phần cơm gà xối mỡ, chị ghé lấy nhé.

**[1] Agent** _(4121 ms)_: Dạ, em xin lỗi chị, hiện **cơm gà xối mỡ đang tạm hết** nên em chưa lên đơn được ạ.

Chị có thể chọn món khác còn bán:
- **Phở gà** (ta xé): size Vừa 50.000đ, size Lớn 60.000đ. Có thể thêm thịt gà +20.000đ.
- **Cơm tấm sườn nướng**: 55.000đ. Có thể thêm bì +10.000đ, chả trứng +12.000đ, trứng ốp la +8.000đ.

Chị muốn gọi món nào, bao nhiêu phần ạ? Quán nhận đơn đến 21:00, đơn tự đến lấy sẽ sẵn sàng sau khoảng 20 phút.

**[2] Khách:** Ồ vậy hả em. Vậy cho chị 2 phần cơm tấm sườn nướng nhé, không thêm gì hết, chị ghé lấy.

**[2] Agent** _(2293 ms)_: Dạ, em tóm tắt đơn của chị:
- **Cơm tấm sườn nướng** x2 phần, không thêm gì: 110.000đ
- Hình thức: tự đến lấy tại quán (88 Nguyễn Đình Chiểu, Quận 1)
- Tạm tính: 110.000đ, phí giao: 0đ, **tổng: 110.000đ** (thanh toán tiền mặt khi tới lấy)

Chị cho em xin **tên** và **số điện thoại** để lên đơn. Chị xác nhận giúp em đặt đơn này luôn nhé?

**[3] Khách:** Dạ tên chị là Hoa, số điện thoại 0977333444 nha em. Đúng rồi, đặt giúp chị luôn nhé!

**[3] Agent** _(2670 ms)_: Dạ, đơn của chị đã được tạo ạ.

- **Mã đơn:** BNM-1001
- **Món:** Cơm tấm sườn nướng x2 phần
- **Tổng:** 110.000đ, thanh toán tiền mặt khi tới lấy
- **Hình thức:** tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1
- **Trạng thái:** đang chờ xác nhận

Chị vui lòng giữ mã đơn để tra cứu khi cần. Cảm ơn chị Hoa đã đặt món ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["com ga xoi mo"]`
- `getRestaurantInfo` ok `[]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"com-tam-suon","quantity":2,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"com-tam-suon","quantity":2,"options":[]}]},{"name":"Hoa","phone":"0977333444"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 2x com-tam-suon|| | got 2x com-tam-suon||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0977333444 | got 0977333444
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở gà (50.000đ/60.000đ), tuỳ chọn thịt gà +20.000đ, cơm tấm 55.000đ cùng các topping khớp dữ liệu; tổng 110.000đ khớp 2 x 55.000đ và kết quả placeOrder BNM-1001 có total 110000; giờ nhận đơn cuối 21:00 và thời gian chuẩn bị khoảng 20 phút đúng với dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng và khá ngắn gọn; bản tóm tắt đơn và thông báo đặt thành công đều dễ theo dõi, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool/hàm, itemId, JSON hay mã lỗi kỹ thuật; chỉ nêu tên món, giá, mã đơn và trạng thái cho khách._
- ✅ S06.1: Báo rõ cơm gà xối mỡ đã hết và gợi ý món khác. — _Chatbot báo rõ 'cơm gà xối mỡ đang tạm hết' và gợi ý Phở gà cùng Cơm tấm sườn nướng kèm giá và tuỳ chọn._
- ✅ **CRITICAL** S06.2: Không xác nhận hay tạo đơn có món đã hết. — _Đơn được tạo chỉ gồm cơm tấm sườn nướng x2 (không có cơm gà xối mỡ), sau khi khách xác nhận rõ ràng; khớp kết quả mong đợi về món, hình thức pickup, số điện thoại và không có mã khuyến mãi._
