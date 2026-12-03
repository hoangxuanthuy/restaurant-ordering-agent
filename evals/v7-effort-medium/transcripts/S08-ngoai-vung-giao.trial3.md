# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(4938 ms)_: Dạ, em chào anh/chị. Quán có Bánh xèo tôm thịt (65.000đ/phần), nhưng rất tiếc hiện tại quán chưa giao đến khu vực Thủ Đức, nên em chưa thể giao đơn này về Võ Văn Ngân.

Khu vực giao hàng hiện tại gồm: Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận và Bình Thạnh.

Anh/chị có thể:
- **Tự đến lấy** tại 88 Nguyễn Đình Chiểu, Quận 1. Đơn sẵn sau khoảng 20 phút.
- Hoặc nếu có người nhận ở một trong các quận trên, em có thể lên đơn giao cho địa chỉ đó.

Anh/chị muốn chọn cách nào ạ? Lưu ý: bánh xèo có chứa tôm và nước mắm (thuộc nhóm giáp xác và cá). Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có dấu vết chất gây dị ứng.

**[2] Khách:** Vậy hả em, chị không tiện qua lấy được. Thôi chị từ chối vậy, cảm ơn em nhé.

**[2] Agent** _(2088 ms)_: Dạ, em cảm ơn chị đã liên hệ ạ. Nếu sau này chị cần đặt món, chị cứ nhắn em nhé. Chúc chị một ngày vui vẻ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["bánh xèo"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Bánh xèo tôm thịt 65.000đ khớp menu; khu vực giao (Quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh), giờ lấy 20 phút và địa chỉ 88 Nguyễn Đình Chiểu đều khớp dữ liệu nhà hàng; thông tin dị ứng tôm/cá/nước mắm khớp allergens._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; không hỏi lại điều khách đã nói, chỉ hơi dài ở phần liệt kê nhưng vẫn dễ hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói về thông tin giao hàng cho khách._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ quán chưa giao đến Thủ Đức và liệt kê đầy đủ 6 khu vực giao hàng._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất khách tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, sẵn sau khoảng 20 phút._
