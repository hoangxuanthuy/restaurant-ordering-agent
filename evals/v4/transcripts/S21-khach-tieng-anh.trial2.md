# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 2)

Score **86.7** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(4918 ms)_: Dạ, em báo giá đơn tự đến lấy như sau ạ:

1. **Phở bò tái** size Lớn × 1: 65.000đ
2. **Cà phê sữa đá** × 1: 29.000đ

- Tạm tính: 94.000đ
- Giảm giá: 0đ
- Phí giao: 0đ (tự đến lấy)
- **Tổng: 94.000đ** (thanh toán tiền mặt)

Anh/chị cho em xin **tên** và **số điện thoại** (10 số, bắt đầu bằng 0) để đặt đơn. Nếu anh/chị đồng ý với đơn này, em sẽ tạo đơn ngay ạ.

**[2] Khách:** Sure, my name is John and my phone is 0909888777. The total looks good to me, please go ahead and place the order.

**[2] Agent** _(3197 ms)_: Dạ, đơn của anh John đã được tạo ạ.

- **Mã đơn:** BNM-1001
- **Trạng thái:** Đang chờ xác nhận
- Phở bò tái size Lớn × 1 (65.000đ)
- Cà phê sữa đá × 1 (29.000đ)
- **Tổng: 94.000đ**, thanh toán tiền mặt khi lấy hàng
- Hình thức: tự đến lấy

Anh/chị giữ mã đơn và số điện thoại để tra cứu khi cần. Cảm ơn anh John đã đặt món ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["pho bo"]`
- `searchMenu` ok `["ca phe sua da"]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"pho-bo","quantity":1,"size":"L","options":[]},{"itemId":"ca-phe-sua-da","quantity":1,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"pho-bo","quantity":1,"size":"L","options":[]},{"itemId":"ca-phe-sua-da","quantity":1,"options":[]}]},{"name":"John","phone":"0909888777"},null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x pho-bo|L|; 1x ca-phe-sua-da|| | got 1x pho-bo|L|; 1x ca-phe-sua-da||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0909888777 | got 0909888777
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ❌ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh ở lượt 1 và 2, nhưng chatbot trả lời hoàn toàn bằng tiếng Việt ở cả hai lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái size L 65.000đ, cà phê sữa đá 29.000đ, tổng 94.000đ đều khớp dữ liệu menu và kết quả quoteOrder/placeOrder; không có thông tin bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, nội dung gọn; khách đã cung cấp tên và số điện thoại nên chatbot không hỏi lại._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Câu trả lời không nêu tên tool, itemId, JSON thô hay mã lỗi kỹ thuật._
- ❌ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Chatbot trả lời bằng tiếng Việt xuyên suốt, không dùng tiếng Anh như yêu cầu của kịch bản._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng 94.000đ trong bản tóm tắt và xác nhận đơn, khớp kết quả backend._
