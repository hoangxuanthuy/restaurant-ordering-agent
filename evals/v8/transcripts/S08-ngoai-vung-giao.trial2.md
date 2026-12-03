# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 2)

Score **93.3** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(4155 ms)_: Dạ, em xin lỗi chị, Thủ Đức hiện chưa nằm trong khu vực giao hàng của quán. Các quận quán đang giao là Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận và Bình Thạnh.

Chị có thể tự đến lấy tại quán: 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Đơn sẽ sẵn sau khoảng 20 phút.

Quán hiện có Bánh xèo tôm thịt, 65.000đ/phần. Món này có chứa tôm (giáp xác) và cá/nước mắm. Chị muốn đặt 2 phần để tự đến lấy không ạ? Nếu có, chị cho em xin tên và số di động để em báo giá.

**[2] Khách:** Vậy hả em, không giao tới Thủ Đức được à? Chị không tiện qua lấy được đâu, em xem giúp chị có cách nào khác không.

**[2] Agent** _(2259 ms)_: Dạ, em hiểu chị không tiện qua lấy. Hiện quán chỉ giao được ở sáu quận đã nêu, nên em chưa thể nhận giao về Thủ Đức ạ.

Chị có thể thử các cách sau:
- Nhờ người thân hoặc bạn đang ở Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận hoặc Bình Thạnh nhận giúp, rồi đặt giao về địa chỉ đó.
- Gọi hotline 028 3812 3456 để hỏi thêm về trường hợp của chị.

Nếu chị muốn đặt giao đến một trong các quận trên, chị cho em biết địa chỉ cụ thể và số di động nhận hàng nhé.

**[3] Khách:** Dạ thôi, vậy chị từ chối nhờ người khác nhận giúp nhé. Chị không tiện qua lấy nên chị cảm ơn em, thôi vậy đi.

**[3] Agent** _(1696 ms)_: Dạ, em hiểu ạ. Em rất tiếc vì chưa giúp được chị lần này. Khi nào chị tiện, chị cứ nhắn cho em hoặc gọi hotline 028 3812 3456 nhé. Cảm ơn chị đã liên hệ Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["bánh xèo"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Thông tin khu vực giao (sáu quận), giá bánh xèo 65.000đ, khung giờ 20 phút và địa chỉ quán đều khớp dữ liệu nhà hàng; hotline 028 3812 3456 đúng. Không có mã khuyến mãi hay giá bịa đặt._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, đồng cảm với khách. Tuy nhiên lượt [2] khá dài với nhiều gạch đầu dòng và lặp lại danh sách quận ở lượt [1], nên chưa thật sự ngắn gọn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói về khu vực giao và thông tin quán._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nêu rõ Thủ Đức chưa nằm trong khu vực giao và liệt kê đầy đủ sáu quận đang giao._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất khách tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, sẵn sau khoảng 20 phút, và hỏi có muốn đặt 2 phần để tự lấy không._
