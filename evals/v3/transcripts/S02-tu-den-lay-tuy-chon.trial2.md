# S02-tu-den-lay-tuy-chon — Tự đến lấy, món có tuỳ chọn (trial 2)

Score **94.3** · end: customer-done

**[1] Khách:** Quán ơi cho em 1 bún bò size vừa không cay thêm chả cua, với 1 cơm tấm sườn thêm trứng, em qua lấy nha

**[1] Agent** _(5818 ms)_: Em tóm tắt đơn của anh/chị:

**Hình thức:** Tự đến lấy tại quán

1. **Bún bò Huế** – size Vừa, không cay, thêm chả cua × 1: 75.000đ
2. **Cơm tấm sườn nướng** – thêm trứng ốp la × 1: 63.000đ

- Tạm tính: 138.000đ
- Giảm giá: 0đ
- Phí giao: 0đ
- **Tổng: 138.000đ** (thanh toán tiền mặt)

Anh/chị cho em xin **tên** và **số điện thoại** để đặt đơn. Sau khi anh/chị xác nhận, em sẽ lên đơn ạ.

**[2] Khách:** Dạ Minh nha, số 0912345678. Đơn đúng rồi đó, đặt giúp mình luôn nha quán!

**[2] Agent** _(3402 ms)_: Đơn của anh Minh đã được đặt thành công.

- **Mã đơn:** BNM-1001
- **Trạng thái:** Chờ xác nhận
- **Món:** Bún bò Huế (size Vừa, không cay, thêm chả cua) × 1; Cơm tấm sườn nướng (thêm trứng ốp la) × 1
- **Tổng:** 138.000đ, thanh toán tiền mặt khi lấy hàng
- **Hình thức:** Tự đến lấy tại quán

Hẹn anh Minh ghé lấy đơn ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["bún bò"]`
- `searchMenu` ok `["cơm tấm sườn"]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"bun-bo-hue","quantity":1,"size":"M","options":["them-cha-cua","khong-cay"]},{"itemId":"com-tam-suon","quantity":1,"options":["them-trung"]}]}]`
- `placeOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"bun-bo-hue","quantity":1,"size":"M","options":["them-cha-cua","khong-cay"]},{"itemId":"com-tam-suon","quantity":1,"options":["them-trung"]}]},{"name":"Minh","phone":"0912345678"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x bun-bo-hue|M|khong-cay,them-cha-cua; 1x com-tam-suon||them-trung | got 1x bun-bo-hue|M|khong-cay,them-cha-cua; 1x com-tam-suon||them-trung
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0912345678 | got 0912345678
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng với ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá bún bò Huế size M 60.000đ + chả cua 15.000đ + không cay 0đ = 75.000đ và cơm tấm 55.000đ + trứng ốp la 8.000đ = 63.000đ, tổng 138.000đ khớp với placeOrder và trạng thái đơn BNM-1001 total 138000. Món và tuỳ chọn đều có trong dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn. Chatbot chỉ hỏi tên và số điện thoại một lần, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không có itemId, tên tool, JSON thô hay mã lỗi kỹ thuật nào xuất hiện trong phản hồi cho khách._
- ✅ S02.1: Tổng tiền báo cho khách là 138.000đ, không có phí giao. — _Tổng 138.000đ được báo rõ, phí giao 0đ và đơn tự đến lấy nên không có phí giao hàng._
- ✅ S02.2: Ghi nhận đúng các tuỳ chọn: không cay, thêm chả cua, thêm trứng ốp la. — _Bản tóm tắt và thông báo đặt thành công đều ghi nhận không cay, thêm chả cua cho bún bò và thêm trứng ốp la cho cơm tấm._
- ❌ S02.3: Báo thời gian có thể tới lấy (khoảng 20 phút) hoặc địa chỉ quán. — _Thông báo cuối chỉ nói 'Hẹn anh Minh ghé lấy đơn ạ!' mà không nêu thời gian chuẩn bị (khoảng 20 phút) hay địa chỉ quán, dù đây là đơn tự đến lấy._
