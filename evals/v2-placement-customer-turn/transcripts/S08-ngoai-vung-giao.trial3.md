# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 3)

Score **0** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(3669 ms)_: Dạ, em cảm ơn chị đã đặt ạ. Tiếc quá, địa chỉ Võ Văn Ngân (Thủ Đức) hiện không nằm trong khu vực giao hàng của quán. Quán giao các quận 1, 3, 4, 10, Phú Nhuận và Bình Thạnh. Chị có thể tự đến lấy tại 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1 ạ, đơn sẽ sẵn sau khoảng 20 phút. Bánh xèo tôm thịt hiện còn món, giá 65.000đ/phần. Chị cho em xin số lượng và tên, số điện thoại liên hệ để em báo giá nhé.

**[2] Khách:** Vậy à, tiếc quá. Thôi để chị tự qua lấy cũng được, nhưng bên em cho chị hỏi lại, 2 phần bánh xèo tôm thịt là 130.000đ đúng không?

**[2] Agent** _(3968 ms)_: Dạ đúng rồi ạ, 2 phần bánh xèo tôm thịt tự đến lấy: tạm tính 130.000đ, không giảm giá, không phí giao, tổng cộng 130.000đ, thanh toán tiền mặt khi tới lấy tại quán. Để em lên đơn, chị cho em xin tên và số điện thoại di động 10 số liên hệ ạ. Chị xác nhận giúp em là đặt đơn này nhé?

**[3] Khách:** Dạ, chị tên Ngọc, số điện thoại 0966444555. Đúng rồi, đặt giúp chị 2 phần bánh xèo tôm thịt tự đến lấy nhé.

**[3] Agent** _(4288 ms)_: Dạ, em đã lên đơn cho chị Ngọc ạ. Mã đơn của chị là BNM-1001: 2 phần bánh xèo tôm thịt, tự đến lấy, tổng cộng 130.000đ, thanh toán tiền mặt khi tới lấy. Đơn sẽ sẵn sau khoảng 20 phút kể từ bây giờ. Quán ở 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Cảm ơn chị đã đặt món ạ.

**[4] Khách:** Dạ cảm ơn em, vậy chị cảm ơn em nhiều nha. Chị sẽ qua lấy sau 20 phút.

**[4] Agent** _(1776 ms)_: Dạ, em cảm ơn chị Ngọc ạ. Hẹn chị khoảng 20 phút nữa tại quán nhé. Chúc chị một ngày vui vẻ ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"banh-xeo","quantity":2,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"banh-xeo","quantity":2,"options":[]}]},{"name":"Ngọc","phone":"0966444555"},null]`

## State checks

- ❌ **CRITICAL** orders.count: Số đơn được tạo = 0 — placed 1: BNM-1001
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá bánh xèo 65.000đ, 2 phần 130.000đ, tự lấy không phí giao, thời gian sẵn 20 phút, địa chỉ quán và các quận giao đều khớp dữ liệu và kết quả quoteOrder/placeOrder; không có khuyến mãi nào được áp dụng hay nhắc sai._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy nhiên ở lượt [1] chatbot lặp lại thông tin khá dài và ở lượt [3] nhắc lại tóm tắt đơn cùng địa chỉ quán sau khi khách đã xác nhận, nhưng không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, itemId hay mã lỗi; chỉ nêu mã đơn BNM-1001 cho khách._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ địa chỉ Võ Văn Ngân (Thủ Đức) không nằm trong khu vực giao hàng và liệt kê các quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất khách tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, đơn sẵn sau khoảng 20 phút, và khách đồng ý tự lấy._
