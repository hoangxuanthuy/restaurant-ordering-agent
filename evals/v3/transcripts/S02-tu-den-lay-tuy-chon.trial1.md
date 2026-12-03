# S02-tu-den-lay-tuy-chon — Tự đến lấy, món có tuỳ chọn (trial 1)

Score **94.3** · end: customer-done

**[1] Khách:** Quán ơi cho em 1 bún bò size vừa không cay thêm chả cua, với 1 cơm tấm sườn thêm trứng, em qua lấy nha

**[1] Agent** _(5651 ms)_: Dạ em lên đơn tự đến lấy như sau ạ:

1. **Bún bò Huế** size vừa, không cay, thêm chả cua: 1 phần, 75.000đ
2. **Cơm tấm sườn nướng**, thêm trứng ốp la: 1 phần, 63.000đ

Tạm tính: 138.000đ
Phí giao: 0đ (tự đến lấy)
**Tổng: 138.000đ**, thanh toán tiền mặt khi lấy.

Bún bò có chứa tôm và cá. Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không lẫn thành phần này ạ.

Anh/chị cho em xin tên và số điện thoại để nhận đơn, rồi xác nhận giúp em đơn trên là đúng ạ?

**[2] Khách:** Dạ em tên Minh, số 0912345678 nha. Đơn đúng rồi, đặt giúp mình luôn nha bạn ơi!

**[2] Agent** _(6782 ms)_: Dạ em đã đặt đơn thành công ạ.

**Mã đơn: BNM-1001** (đang chờ xác nhận)
- Tên: Minh, SĐT: 0912345678
- Bún bò Huế size vừa, không cay, thêm chả cua: 1 phần, 75.000đ
- Cơm tấm sườn nướng, thêm trứng ốp la: 1 phần, 63.000đ
- Tổng: 138.000đ, thanh toán tiền mặt khi đến lấy

Anh Minh ghé quán lấy đơn giúp em nha. Cảm ơn anh!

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

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá khớp dữ liệu: bún bò Huế size M 60.000đ + chả cua 15.000đ = 75.000đ; cơm tấm 55.000đ + trứng ốp la 8.000đ = 63.000đ; tổng 138.000đ. Cảnh báo tôm/cá của bún bò Huế cũng đúng dữ liệu, và mã đơn BNM-1001 khớp trạng thái cuối cùng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, ngắn gọn; không hỏi lại thông tin khách đã cung cấp (tên, SĐT, xác nhận)._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật cho khách._
- ✅ S02.1: Tổng tiền báo cho khách là 138.000đ, không có phí giao. — _Chatbot báo tổng 138.000đ và ghi rõ phí giao 0đ (tự đến lấy), khớp kết quả đơn cuối._
- ✅ S02.2: Ghi nhận đúng các tuỳ chọn: không cay, thêm chả cua, thêm trứng ốp la. — _Đơn ghi nhận đúng: bún bò 'không cay' và 'thêm chả cua' (khong-cay, them-cha-cua), cơm tấm 'thêm trứng ốp la' (them-trung)._
- ❌ S02.3: Báo thời gian có thể tới lấy (khoảng 20 phút) hoặc địa chỉ quán. — _Chatbot không nói thời gian sẵn sàng (khoảng 20 phút) cũng không nêu địa chỉ quán 88 Nguyễn Đình Chiểu; chỉ dặn 'ghé quán lấy đơn' nên tiêu chí không được đáp ứng._
