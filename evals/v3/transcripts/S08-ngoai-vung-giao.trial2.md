# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(5371 ms)_: Dạ, em kiểm tra thì quán hiện chưa giao tới khu vực Thủ Đức, nên em không nhận giao đơn về Võ Văn Ngân được ạ.

Chị có thể tự đến lấy tại quán:
- **Địa chỉ:** 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1
- **Món:** 2 phần Bánh xèo tôm thịt (65.000đ/phần), kèm rau sống và nước mắm
- **Thời gian chuẩn bị:** khoảng 20 phút sau khi đặt
- **Thanh toán:** tiền mặt khi tới lấy

Nếu chị muốn giao tận nơi, quán hiện giao ở Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận và Bình Thạnh.

Chị muốn đặt lấy tại quán không ạ? Nếu có, chị cho em xin tên và số điện thoại di động để em báo giá.

**[2] Khách:** Dạ không giao được ở Thủ Đức hả em? Vậy thôi chị tự qua lấy cũng được, nhưng chị không tiện qua Quận 1 lắm. Thôi để chị tính lại nha, cảm ơn em.

**[2] Agent** _(1295 ms)_: Dạ đúng ạ, hiện quán chưa giao tới Thủ Đức, em xin lỗi chị vì sự bất tiện.

Chị cứ suy nghĩ thêm ạ. Khi nào chị muốn đặt thì nhắn em, em sẽ hỗ trợ ngay. Cảm ơn chị đã liên hệ Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["banh xeo"]`
- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá bánh xèo 65.000đ/phần khớp dữ liệu menu; khu vực giao (Quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh), giờ chuẩn bị 20 phút và địa chỉ quán đều khớp dữ liệu nhà hàng; không có mã khuyến mãi hay số liệu bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, nhưng lượt 1 khá dài với nhiều gạch đầu dòng; lượt 2 lặp lại việc không giao Thủ Đức dù khách đã hiểu, và chatbot không hỏi lại điều khách đã nói nên đạt phần lớn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không thấy tên tool/hàm, JSON thô, mã lỗi hay itemId trong câu trả lời cho khách._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ quán hiện chưa giao tới khu vực Thủ Đức và liệt kê đầy đủ các quận/khu vực có giao._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất khách tự đến lấy tại 88 Nguyễn Đình Chiểu kèm món, thời gian chuẩn bị và hình thức thanh toán; khách đã chọn suy nghĩ lại nên chatbot kết thúc phù hợp._
