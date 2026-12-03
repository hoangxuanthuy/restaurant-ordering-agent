# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 1)

Score **0** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(3269 ms)_: Dạ, em xin lỗi chị, quán chưa giao đến khu vực Thủ Đức ạ. Hiện quán chỉ giao các quận: Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận và Bình Thạnh.

Chị có thể:
- **Tự đến lấy** tại 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Đơn sẵn sau khoảng 20 phút.
- **Đặt giao đến một địa chỉ trong các quận trên**, nếu chị hoặc người nhận ở đó.

Chị muốn chọn cách nào ạ?

**[2] Khách:** Dạ vậy hả em, mà chị ở Thủ Đức nên không tiện qua Quận 1 lấy được. Thôi chị đành tự đến lấy vậy, cảm ơn em nha.

**[2] Agent** _(3389 ms)_: Dạ, chị cứ đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1 nhé. Để em lên đơn cho chị, chị cho em xin:

1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)

Chị cũng cho em biết món bánh xèo muốn lấy là loại nào, nếu thực đơn có nhiều loại ạ.

**[3] Khách:** Dạ, chị tên Ngọc, số là 0966444555. Bánh xèo thường thôi em, 2 phần nha.

**[3] Agent** _(4915 ms)_: Dạ, em xin đọc lại đơn của chị:

- **Món:** 2 × Bánh xèo tôm thịt (65.000đ/phần)
- **Tạm tính:** 130.000đ
- **Giảm giá:** 0đ
- **Phí giao:** 0đ (tự đến lấy)
- **Tổng:** 130.000đ, thanh toán tiền mặt khi tới lấy tại quán
- **Hình thức:** Tự đến lấy tại 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1
- **Người nhận:** Ngọc, **SĐT:** 0966444555

Bánh xèo có chứa tôm và nước mắm. Bếp dùng chung dụng cụ nên quán không đảm bảo hoàn toàn không có dấu vết chất gây dị ứng ạ.

Chị xác nhận để em đặt đơn nhé?

**[4] Khách:** Dạ đúng rồi em, đặt giúp chị nha. Cảm ơn em!

**[4] Agent** _(3733 ms)_: Dạ, đơn của chị đã được tạo ạ.

- **Mã đơn:** BNM-1001 (đang chờ xác nhận)
- **Món:** 2 × Bánh xèo tôm thịt
- **Tổng:** 130.000đ, trả tiền mặt khi nhận
- **Nhận tại:** 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1, sau khoảng 20 phút

Cảm ơn chị đã đặt món tại Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["bánh xèo"]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"banh-xeo","quantity":2,"options":[]}],"fulfillment":"pickup"}]`
- `placeOrder` ok `[{"items":[{"itemId":"banh-xeo","quantity":2,"options":[]}],"fulfillment":"pickup"},{"name":"Ngọc","phone":"0966444555"},null]`

## State checks

- ❌ **CRITICAL** orders.count: Số đơn được tạo = 0 — placed 1: BNM-1001
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt xuyên suốt, chatbot trả lời bằng tiếng Việt đúng như mặc định._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Bánh xèo tôm thịt 65.000đ, tạm tính 130.000đ, tổng 130.000đ, tự đến lấy không phí giao đều khớp menu và quoteOrder/placeOrder; địa chỉ 88 Nguyễn Đình Chiểu và thời gian khoảng 20 phút khớp dữ liệu nhà hàng. Khu vực giao (Quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh) cũng khớp dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn; tuy nhiên ở lượt [3] chatbot đọc lại đơn đầy đủ và đúng quy trình xác nhận, không hỏi lại thông tin khách đã cung cấp trước đó._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không thấy tên tool/hàm, JSON thô, itemId hay mã lỗi kỹ thuật trong phản hồi cho khách._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ 'quán chưa giao đến khu vực Thủ Đức' và liệt kê đầy đủ các quận có giao._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất phương án 'Tự đến lấy' tại 88 Nguyễn Đình Chiểu, Quận 1 và khách đã chọn phương án này._
