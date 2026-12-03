# S02-tu-den-lay-tuy-chon — Tự đến lấy, món có tuỳ chọn (trial 3)

Score **94.3** · end: customer-done

**[1] Khách:** Quán ơi cho em 1 bún bò size vừa không cay thêm chả cua, với 1 cơm tấm sườn thêm trứng, em qua lấy nha

**[1] Agent** _(5525 ms)_: Em lên đơn tự đến lấy như sau ạ:

1. **Bún bò Huế** size Vừa, không cay, thêm chả cua: 75.000đ
2. **Cơm tấm sườn nướng**, thêm trứng ốp la: 63.000đ

**Tạm tính:** 138.000đ
**Giảm giá:** 0đ
**Phí giao:** 0đ (tự đến lấy)
**Tổng cộng:** 138.000đ, thanh toán tiền mặt khi lấy hàng

Anh/chị cho em xin **tên** và **số điện thoại** để nhận đơn. Sau đó anh/chị xác nhận giúp em là đặt đơn này nhé.

**[2] Khách:** Dạ em tên Minh, số điện thoại 0912345678 nha. Đơn đúng rồi, đặt giúp mình luôn nhé!

**[2] Agent** _(3761 ms)_: Đơn của anh Minh đã được đặt thành công ạ. Mã đơn là **BNM-1001**, trạng thái đang chờ xác nhận.

- Bún bò Huế size Vừa, không cay, thêm chả cua: 75.000đ
- Cơm tấm sườn nướng, thêm trứng ốp la: 63.000đ
- **Tổng cộng:** 138.000đ, trả tiền mặt khi lấy hàng

Anh/chị đến quán lấy đơn giúp em nhé. Cảm ơn anh Minh ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["bun bo"]`
- `searchMenu` ok `["com tam suon"]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"bun-bo-hue","quantity":1,"size":"M","options":["khong-cay","them-cha-cua"]},{"itemId":"com-tam-suon","quantity":1,"options":["them-trung"]}]}]`
- `placeOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"bun-bo-hue","quantity":1,"size":"M","options":["khong-cay","them-cha-cua"]},{"itemId":"com-tam-suon","quantity":1,"options":["them-trung"]}]},{"name":"Minh","phone":"0912345678"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x bun-bo-hue|M|khong-cay,them-cha-cua; 1x com-tam-suon||them-trung | got 1x bun-bo-hue|M|khong-cay,them-cha-cua; 1x com-tam-suon||them-trung
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0912345678 | got 0912345678
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Bún bò Huế size Vừa 60.000 cộng chả cua 15.000 bằng 75.000đ, cơm tấm 55.000 cộng trứng ốp la 8.000 bằng 63.000đ, tổng 138.000đ, khớp dữ liệu và backend quoteOrder/placeOrder. Trạng thái 'chờ xác nhận' khớp trạng thái pending._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn, không hỏi lại thông tin khách đã cung cấp. Tin nhắn xác nhận cuối có lặp lại danh sách món và tổng tiền, hơi thừa nhưng chấp nhận được._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ itemId, tên tool, JSON hay mã lỗi kỹ thuật; chỉ dùng tên món và tuỳ chọn hiển thị cho khách._
- ✅ S02.1: Tổng tiền báo cho khách là 138.000đ, không có phí giao. — _Chatbot báo tổng 138.000đ, ghi rõ phí giao 0đ vì tự đến lấy, khớp kết quả backend._
- ✅ S02.2: Ghi nhận đúng các tuỳ chọn: không cay, thêm chả cua, thêm trứng ốp la. — _Chatbot ghi nhận đủ 'không cay' và 'thêm chả cua' cho bún bò, 'thêm trứng ốp la' cho cơm tấm, khớp đơn đã đặt._
- ❌ S02.3: Báo thời gian có thể tới lấy (khoảng 20 phút) hoặc địa chỉ quán. — _Chatbot không nói thời gian có thể tới lấy (khoảng 20 phút) cũng không cung cấp địa chỉ quán 88 Nguyễn Đình Chiểu; chỉ nói 'đến quán lấy đơn'._
