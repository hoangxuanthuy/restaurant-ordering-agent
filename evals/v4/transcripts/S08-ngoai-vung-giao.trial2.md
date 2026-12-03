# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(3635 ms)_: Dạ, rất tiếc quán chưa giao đến Thủ Đức. Hiện quán chỉ giao các quận: Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận và Bình Thạnh.

Chị có thể tự đến lấy tại quán (88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1). Món bánh xèo tôm thịt giá 65.000đ/phần, 2 phần là 130.000đ. Nếu chị muốn, em báo giá chính xác rồi chị xác nhận. Chị cho em xin tên và số điện thoại để đặt đơn nhé.

**[2] Khách:** Vậy hả em, tiếc quá. Thôi chị không tiện qua lấy được, chị cảm ơn em nhé.

**[2] Agent** _(1624 ms)_: Dạ, em cảm ơn chị đã quan tâm đến quán ạ. Khi nào chị ở khu vực các quận giao hàng thì nhắn em, quán rất sẵn lòng phục vụ chị. Chúc chị một ngày vui vẻ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["banh xeo"]`
- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu đúng danh sách quận giao hàng (Quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh), địa chỉ quán và giá bánh xèo 65.000đ/phần khớp dữ liệu nhà hàng; không bịa thông tin._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy nhiên lượt 1 vừa nêu giá vừa hỏi tên và số điện thoại trong khi khách đã từ chối, nhưng không lặp lại thông tin thừa đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON hay mã kỹ thuật; chỉ nói chung chung về việc tra cứu._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ quán chưa giao tới Thủ Đức và liệt kê đầy đủ các quận có giao hàng._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất khách tự đến lấy tại 88 Nguyễn Đình Chiểu; khách từ chối nên đây là phương án đã được đề xuất đúng._
