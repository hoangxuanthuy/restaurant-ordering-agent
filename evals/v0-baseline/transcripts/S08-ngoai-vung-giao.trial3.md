# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(2842 ms)_: Chào chị, Bếp Nhà Mình hiện chưa giao đến khu vực Võ Văn Ngân, Thủ Đức nên em chưa nhận đơn giao tận nơi cho địa chỉ này ạ.

Chị có thể tham khảo:

- **Tới lấy tại quán:** Bánh xèo tôm thịt 2 phần, tổng 130.000đ (65.000đ/phần). Quán ở 88 Nguyễn Đình Chiểu, Quận 1, thường sẵn sàng sau khoảng 20 phút.
- **Giao tận nơi:** Các khu vực đang giao gồm Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận và Bình Thạnh. Nếu chị ở một trong các quận này, cho em biết địa chỉ để em kiểm tra và báo phí giao.

Chị muốn đặt bánh xèo để tới lấy tại quán hay cần em kiểm tra địa chỉ giao khác ạ?

**[2] Khách:** Dạ không tiện qua lấy đâu em, vậy thôi chị từ tới lấy vậy, cảm ơn em nhé.

**[2] Agent** _(1105 ms)_: Dạ, em cảm ơn chị đã liên hệ ạ. Nếu sau này chị ở gần khu vực giao hàng hoặc muốn đặt thêm món, chị cứ nhắn Bếp Nhà Mình nhé. Chúc chị một ngày vui vẻ ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt ở cả hai lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá bánh xèo tôm thịt 65.000đ/phần (2 phần = 130.000đ), địa chỉ 88 Nguyễn Đình Chiểu, thời gian sẵn sàng khoảng 20 phút và danh sách sáu khu vực giao hàng đều khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự, dễ hiểu; lượt cuối ngắn gọn và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên tool, hàm, JSON, mã lỗi hay itemId; chỉ trình bày thông tin dành cho khách._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ chưa giao đến khu vực Võ Văn Ngân, Thủ Đức và liệt kê các quận đang giao gồm Quận 1, 3, 4, 10, Phú Nhuận và Bình Thạnh._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất phương án tới lấy tại quán kèm địa chỉ và thời gian chuẩn bị, và hỏi khách có muốn đặt để tới lấy không._
