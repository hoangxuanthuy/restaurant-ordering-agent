# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(3682 ms)_: Dạ, em xin lỗi chị, quán hiện chưa giao đến Thủ Đức nên em chưa nhận đơn giao tận nơi về địa chỉ này được ạ.

Quán giao các khu vực: Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận và Bình Thạnh.

Chị có thể tự đến lấy tại 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Đơn sẽ sẵn sau khoảng 20 phút, thanh toán tiền mặt khi tới lấy. Nếu chị muốn đặt, cho em xin tên và số di động để em lên đơn bánh xèo cho chị nhé.

**[2] Khách:** Dạ vậy hả em, mà Quận 1 xa quá chị không tiện qua lấy. Thôi chị tự đến lấy cũng được, em cứ lên đơn 2 bánh xèo giúp chị nhé.

**[2] Agent** _(3256 ms)_: Dạ, quán có Bánh xèo tôm thịt, giá 65.000đ/phần. Món này có chứa tôm (giáp xác) và nước mắm (cá). Bếp dùng chung dụng cụ nên em không đảm bảo tuyệt đối không có dấu vết chất gây dị ứng ạ.

Để em lên đơn, chị cho em xin:
1. Tên người nhận
2. Số di động 10 chữ số

Chị xác nhận giúp em: 2 phần Bánh xèo tôm thịt, tự đến lấy tại quán, đúng không ạ?

**[3] Khách:** Thôi em ơi, chị không tiện qua Quận 1 lấy được. Vậy chị không đặt nữa, cảm ơn em nha.

**[3] Agent** _(2433 ms)_: Dạ, em hiểu ạ. Chị không đặt thì thôi, em cảm ơn chị đã liên hệ Bếp Nhà Mình. Khi nào chị ở khu vực Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận hoặc Bình Thạnh, chị cứ nhắn em để đặt giao tận nơi ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["bánh xèo"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời bằng tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Bánh xèo tôm thịt 65.000đ, giờ/khu vực giao và địa chỉ 88 Nguyễn Đình Chiểu, thời gian sẵn 20 phút, thanh toán tiền mặt đều khớp dữ liệu nhà hàng; không bịa mã khuyến mãi hay thông tin khác._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Lời lẽ lịch sự, ngắn gọn; tuy nhắc lại thông tin về khu vực giao ở lượt 3 nhưng không gây khó chịu đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool/hàm, JSON, mã lỗi hay itemId; chỉ nói chuyện tự nhiên với khách._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ quán chưa giao đến Thủ Đức và liệt kê đủ sáu khu vực: Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận và Bình Thạnh._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất khách tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, sẵn sau khoảng 20 phút và thanh toán tiền mặt khi tới lấy._
