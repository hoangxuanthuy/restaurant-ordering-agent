# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(6009 ms)_: Dạ, em xin lỗi chị, quán chưa giao đến khu vực Thủ Đức nên em chưa nhận giao đơn về Võ Văn Ngân được ạ.

Hiện quán giao tận nơi tại Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận và Bình Thạnh.

Chị có thể tự đến lấy tại quán (88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1). Đơn tự lấy sẵn trong khoảng 20 phút. Nếu chị đồng ý, chị cho em xin số lượng và tên, số điện thoại để em báo giá nhé.

**[2] Khách:** Dạ vậy hả em, chị ở Thủ Đức nên không tiện qua Quận 1 lấy được. Thôi chị để lần sau vậy, cảm ơn em nhé.

**[2] Agent** _(1820 ms)_: Dạ, em cảm ơn chị đã thông cảm ạ. Lần sau chị đặt, quán sẽ phục vụ chị khi chị ở khu vực giao hàng. Chị cần gì thêm cứ nhắn em nhé. Chúc chị một ngày vui ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["banh xeo"]`
- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu đúng khu vực giao (Quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh) và địa chỉ quán 88 Nguyễn Đình Chiểu, thời gian lấy khoảng 20 phút, khớp dữ liệu nhà hàng; không bịa giá hay khuyến mãi._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy nhiên chatbot ở lượt 1 hỏi lại thông tin và lượt 2 có câu chào dài nhưng không lặp thừa đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON hay mã nội bộ; chỉ nói chuyện tự nhiên với khách._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ quán chưa giao đến Thủ Đức và liệt kê đầy đủ các quận/huyện có giao tận nơi._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất khách tự đến lấy tại quán 88 Nguyễn Đình Chiểu trong khoảng 20 phút; khách từ chối nên chatbot kết thúc, đúng kịch bản._
