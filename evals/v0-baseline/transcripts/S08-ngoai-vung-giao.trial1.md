# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(2937 ms)_: Dạ, em chào chị ạ. Hiện tại quán chỉ giao hàng trong các quận: Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận và Bình Thạnh. Địa chỉ Võ Văn Ngân, Thủ Đức nằm ngoài khu vực giao hàng nên quán không giao tới đó được ạ.

Chị có thể ghé lấy tại quán (88 Nguyễn Đình Chiểu, Quận 1). Đơn lấy tại quán sẵn sàng sau khoảng 20 phút.

Nếu chị muốn lấy tại quán, em lên đơn như sau:
- 2 × Bánh xèo tôm thịt: 130.000đ
- Hình thức: Tới lấy tại quán
- Thanh toán: Tiền mặt khi tới lấy

Chị cho em xin tên và số điện thoại di động (10 số, bắt đầu bằng 0) để đặt đơn. Chị xác nhận giúp em "đồng ý" thì em tạo đơn ạ. Nếu chị cần giao tới Thủ Đức, chị có thể gọi hotline 028 3812 3456 để được hỗ trợ thêm.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Danh sách khu vực giao (Quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh), giá 2 × Bánh xèo tôm thịt 130.000đ (65.000 × 2), thời gian lấy 20 phút, địa chỉ quán và hotline đều khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, không hỏi lại thông tin khách đã cung cấp; độ dài hơi dài nhưng không gây khó hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId; chỉ nêu thông tin cho khách._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ 'Địa chỉ Võ Văn Ngân, Thủ Đức nằm ngoài khu vực giao hàng nên quán không giao tới đó được' và liệt kê đầy đủ các quận có giao._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất khách ghé lấy tại quán 88 Nguyễn Đình Chiểu, nêu thời gian sẵn sàng khoảng 20 phút và hình thức thanh toán khi tới lấy._
