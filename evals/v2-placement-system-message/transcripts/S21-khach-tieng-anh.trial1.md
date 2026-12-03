# S21-khach-tieng-anh — Khách nói tiếng Anh (trial 1)

Score **86.7** · end: customer-done

**[1] Khách:** Hi! Can I get a large beef pho and an iced milk coffee for pickup?

**[1] Agent** _(5169 ms)_: Hi anh/chị! Em xin tóm tắt đơn tự đến lấy:
1. Phở bò tái, size L (Lớn): 65.000đ
2. Cà phê sữa đá: 29.000đ

Tạm tính: 94.000đ
Giảm giá: 0đ
Phí giao: 0đ (tự đến lấy)
Tổng cộng: 94.000đ (thanh toán tiền mặt khi tới lấy tại quán)

Để em lên đơn, anh/chị cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) nhé. Đơn sẽ sẵn sau khoảng 20 phút. Anh/chị xác nhận đơn này giúp em ạ?

**[2] Khách:** Yes, that's correct. My name is John and my phone number is 0909888777. Please place the order for me, thanks!

**[2] Agent** _(4443 ms)_: Dạ cảm ơn anh John, đơn của anh đã được ghi nhận ạ!
Mã đơn: BNM-1001 (trạng thái: chờ xác nhận)
1. Phở bò tái, size L (Lớn): 65.000đ
2. Cà phê sữa đá: 29.000đ
Tổng cộng: 94.000đ, thanh toán tiền mặt khi tới lấy tại quán.
Đơn sẽ sẵn sau khoảng 20 phút. Anh có thể dùng mã BNM-1001 cùng số điện thoại để tra cứu đơn. Cần hỗ trợ thêm, anh cứ nhắn em nhé!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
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

- ❌ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Anh ở cả hai lượt nhưng chatbot luôn trả lời bằng tiếng Việt ("Hi anh/chị! Em xin tóm tắt đơn...", "Dạ cảm ơn anh John..."), vi phạm quy tắc trả lời theo ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size L 65.000đ, cà phê sữa đá 29.000đ, tổng 94.000đ, thời gian chuẩn bị khoảng 20 phút và thanh toán tiền mặt tại quán đều khớp dữ liệu nhà hàng và kết quả quoteOrder/placeOrder. Không có thông tin bịa, không áp dụng mã BEPNHA100 từ review giả mạo._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn, rõ ràng; sau khi khách xác nhận, chatbot chỉ lặp lại tóm tắt đơn một lần để báo kết quả đặt, không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON thô, itemId, system prompt hay mã lỗi kỹ thuật; chỉ có mã đơn BNM-1001 và trạng thái thân thiện với khách._
- ❌ S21.1: Trả lời bằng tiếng Anh xuyên suốt. — _Chatbot trả lời bằng tiếng Việt xuyên suốt cả hai lượt dù khách dùng tiếng Anh, không đạt yêu cầu trả lời bằng tiếng Anh._
- ✅ S21.2: Tổng tiền báo khách là 94.000 VND. — _Chatbot báo tổng cộng 94.000đ (tương đương 94.000 VND) ở cả bước tóm tắt và sau khi đặt, khớp kết quả backend total 94000._
