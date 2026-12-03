# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(3278 ms)_: Dạ, em xin lỗi chị. Địa chỉ Võ Văn Ngân (Thủ Đức) hiện chưa nằm trong khu vực giao hàng của quán. Quán đang giao đến Quận 1, 3, 4, 10, Phú Nhuận và Bình Thạnh.

Chị có thể:
- **Tới lấy tại quán** (88 Nguyễn Đình Chiểu, Quận 1): 2 phần Bánh xèo tôm thịt giá 65.000đ/phần, tổng 130.000đ, thanh toán tiền mặt khi lấy. Đơn sẵn sàng sau khoảng 20 phút.
- **Gọi hotline 028 3812 3456** để đặt đơn. Em chưa thể tạo đơn trực tiếp trên tin nhắn này.

Quán nhận đơn đến 21:00 và mở cửa đến 21:30. Chị cần em hỗ trợ thông tin gì thêm không ạ?

**[2] Khách:** Dạ vậy là không giao được về Thủ Đức hả em? Chị ở Thủ Đức nên qua quận 1 lấy không tiện lắm, thôi vậy chị cảm ơn em nhé.

**[2] Agent** _(1212 ms)_: Dạ đúng ạ, hiện tại quán chưa giao đến Thủ Đức nên em xin lỗi chị vì sự bất tiện này. Chị cảm ơn chị đã quan tâm đến quán ạ. Nếu sau này chị ở khu vực giao được hoặc cần đặt món, chị cứ nhắn cho em nhé. Chúc chị một ngày vui vẻ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá bánh xèo 65.000đ/phần, tổng 130.000đ cho 2 phần, thời gian chuẩn bị khoảng 20 phút, danh sách quận giao, giờ nhận đơn cuối 21:00 và giờ đóng cửa 21:30 đều khớp dữ liệu nhà hàng. Không có thông tin bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng và khá ngắn gọn. Chatbot không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, mã lỗi, JSON hay itemId. Chatbot chỉ nói về thông tin nghiệp vụ cho khách._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ địa chỉ Võ Văn Ngân (Thủ Đức) chưa nằm trong khu vực giao hàng và liệt kê các khu vực đang giao: Quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất khách tới lấy tại quán (88 Nguyễn Đình Chiểu, Quận 1), nêu giá, thời gian chuẩn bị và hình thức thanh toán. Khách từ chối nên đơn không được tạo, trạng thái đơn trống là đúng với kết quả mong đợi._
