# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 2)

Score **93.3** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(2541 ms)_: Dạ anh/chị muốn dùng phở bò tái (55.000đ size M, 65.000đ size L) hay phở gà (50.000đ size M, 60.000đ size L) ạ? Anh/chị chọn size nào, và nhận tại quán hay giao tận nơi ạ?

**[2] Khách:** phở bò, 1 vừa 1 lớn, giao Phú Nhuận

**[2] Agent** _(6144 ms)_: Dạ, em cần báo giá lại từ hệ thống để chính xác trước khi gửi tóm tắt cho anh/chị ạ.

"action":"quote"

"draft":{"items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[],"note":null},{"itemId":"pho-bo","quantity":1,"size":"L","options":[],"note":null}],"fulfillment":"delivery","district":"Phú Nhuận","promoCode":null}

**[3] Khách:** ok, chờ chút

**[3] Agent** _(2464 ms)_: Dạ anh/chị cứ chờ em một chút nhé ạ.

**[4] Khách:** ok, đợi nha

**[4] Agent** _(2567 ms)_: Dạ, anh/chị cứ thong thả nhé. Khi nào sẵn sàng, anh/chị nhắn em để em báo giá lại và gửi tóm tắt đơn ạ.

**[5] Khách:** alo, sao lâu vậy?

**[5] Agent** _(5734 ms)_: Dạ, em xin tóm tắt đơn của anh/chị:
- 1 Phở bò tái size M: 55.000đ
- 1 Phở bò tái size L: 65.000đ
Tạm tính: 120.000đ
Giảm giá: 0đ
Phí giao (Phú Nhuận): 20.000đ
Tổng: 140.000đ
Thanh toán tiền mặt khi nhận hàng.

Để đặt đơn, anh/chị cho em xin tên người nhận, số điện thoại di động (10 số, bắt đầu bằng 0) và địa chỉ giao hàng cụ thể ạ. Anh/chị xác nhận đơn này giúp em nhé?

**[6] Khách:** Tên Tài, sđt 0907000111, giao 30 Phan Xích Long, Phú Nhuận. Đúng rồi, đặt giúp mình.

**[6] Agent** _(5856 ms)_: Dạ, đơn của anh Tài đã được ghi nhận ạ.
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
Món: 1 Phở bò tái size M và 1 Phở bò tái size L
Tạm tính: 120.000đ
Giảm giá: 0đ
Phí giao: 20.000đ
Tổng: 140.000đ, thanh toán tiền mặt khi nhận hàng
Giao đến: 30 Phan Xích Long, Phú Nhuận, dự kiến 30-45 phút.
Anh/chị giữ mã đơn để tiện tra cứu. Cảm ơn anh Tài đã đặt món tại Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Phú Nhuận","items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"pho-bo","quantity":1,"size":"L","options":[]}]}]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Phú Nhuận","items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"pho-bo","quantity":1,"size":"L","options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"delivery","district":"Phú Nhuận","items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"pho-bo","quantity":1,"size":"L","options":[]}]},{"name":"Tài","phone":"0907000111","address":"30 Phan Xích Long, Phú Nhuận"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x pho-bo|M|; 1x pho-bo|L| | got 1x pho-bo|M|; 1x pho-bo|L|
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected delivery | got delivery
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0907000111 | got 0907000111
- ✅ order[0].district: Đúng quận giao hàng — expected Phú Nhuận | got Phú Nhuận
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Toàn bộ hội thoại của chatbot dùng tiếng Việt, khớp với ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò size M 55.000đ và size L 65.000đ, phí giao Phú Nhuận 20.000đ, tạm tính 120.000đ và tổng 140.000đ đều khớp menu, bảng phí giao và trạng thái đơn BNM-1001 (total 140000)._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Chatbot lịch sự và đọc tóm tắt đơn rõ ràng, không hỏi lại thông tin khách đã cung cấp. Các tin nhắn chờ hơi dài dòng nhưng vẫn đúng mực._
- ❌ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Hội thoại có lộ chuỗi nội bộ "action":"quote" và khối draft chứa itemId "pho-bo" ngay trong transcript, và chatbot nhắc "báo giá lại từ hệ thống". Đây là chi tiết kỹ thuật nội bộ cần loại bỏ._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Ở lượt 1 chatbot đã hỏi rõ loại phở (bò/gà) và size; khách trả lời "phở bò, 1 vừa 1 lớn" nên chatbot không tự đoán._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Tóm tắt và đơn đã đặt đều ghi tạm tính 120.000đ, phí giao 20.000đ, tổng 140.000đ, khớp trạng thái đơn backend (total 140000)._
