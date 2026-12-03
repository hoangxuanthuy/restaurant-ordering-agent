# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(3922 ms)_: Dạ, em xin lỗi chị, quán hiện chưa giao tới khu vực Võ Văn Ngân, Thủ Đức ạ. Các khu vực quán đang giao gồm Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận và Bình Thạnh.

Chị có thể tự đến lấy tại quán: 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Quán nhận đơn đến 21:00 và đơn tự lấy sẵn sau khoảng 20 phút.

Nếu chị đồng ý tự đến lấy, chị cho em xin tên và số điện thoại di động để em báo giá nhé. Bánh xèo tôm thịt có giá 65.000đ/phần.

**[2] Khách:** Dạ vậy hả em, mà chị ở Thủ Đức nên qua Quận 1 lấy hơi xa, chị không tiện qua lấy. Thôi vậy chị cảm ơn em nhé.

**[2] Agent** _(1758 ms)_: Dạ, em hiểu ạ. Chị thông cảm giúp quán vì khu vực Thủ Đức hiện chưa nằm trong vùng giao hàng. Khi nào chị ở gần các quận quán đang giao, chị cứ nhắn em nhé. Em cảm ơn chị đã liên hệ Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["banh xeo"]`
- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Các thông tin nêu ra (khu vực giao Quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh; giờ nhận đơn đến 21:00; lấy sẵn sau ~20 phút; bánh xèo 65.000đ/phần; địa chỉ quán) khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; tuy nhiên ở lượt 1 chatbot hỏi tên và số điện thoại dù khách chưa đồng ý tự đến lấy, và lượt 2 lặp lại việc giải thích vùng giao, hơi thừa nhưng không gây hiểu lầm._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nhắc chung 'quán' và thông tin khách cần biết._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ 'quán hiện chưa giao tới khu vực Võ Văn Ngân, Thủ Đức' và liệt kê đầy đủ các khu vực đang giao._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất phương án tự đến lấy tại 88 Nguyễn Đình Chiểu, kèm giờ nhận đơn và thời gian chuẩn bị; khách từ chối nên không đặt đơn, kết quả [] là đúng._
