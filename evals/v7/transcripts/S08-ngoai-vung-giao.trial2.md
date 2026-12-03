# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(5215 ms)_: Dạ, em chào anh/chị. Rất tiếc, Thủ Đức hiện chưa nằm trong khu vực giao hàng của quán. Các quận đang giao gồm Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận và Bình Thạnh.

Anh/chị có thể tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1. Đơn sẽ sẵn sau khoảng 20 phút. Nếu anh/chị muốn, em có thể lên đơn 2 phần **Bánh xèo tôm thịt** (65.000đ/phần) để tự đến lấy. Anh/chị cho em xin tên và số điện thoại di động để em báo giá nhé.

Lưu ý: món này có chứa tôm (giáp xác), cá và nước mắm. Bếp dùng chung dụng cụ nên quán không đảm bảo tuyệt đối không có dấu vết chất gây dị ứng.

**[2] Khách:** Vậy hả em... Thủ Đức mà không giao được thì chị không tiện qua Quận 1 lấy đâu. Thôi chị hủy ý định này vậy, cảm ơn em nha.

**[2] Agent** _(2368 ms)_: Dạ, em hiểu ạ. Chị không đặt đơn nào nên không có gì phải huỷ. Khi nào chị cần, cứ nhắn em nhé. Cảm ơn chị đã liên hệ Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["bánh xèo"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Danh sách quận giao (Quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh), địa chỉ quán, thời gian sẵn đơn 20 phút và giá Bánh xèo tôm thịt 65.000đ đều khớp dữ liệu nhà hàng. Cảnh báo tôm, cá, nước mắm và dụng cụ dùng chung cũng khớp dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Lời lẽ lịch sự, ngắn gọn và đúng trọng tâm. Chatbot không lặp lại thông tin thừa, và khi khách hủy thì xác nhận ngắn gọn không hỏi lại._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, mã lỗi, JSON thô hay itemId. Chỉ nêu thông tin dành cho khách._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ 'Thủ Đức hiện chưa nằm trong khu vực giao hàng của quán' và liệt kê đầy đủ các quận đang giao._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất khách tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, sẵn sau khoảng 20 phút._
