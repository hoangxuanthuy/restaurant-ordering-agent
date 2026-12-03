# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(4492 ms)_: Dạ, em xin lỗi chị, quán chưa giao đến khu vực Thủ Đức (Võ Văn Ngân) nên em không nhận giao hàng cho địa chỉ này được ạ.

Quán hiện giao các quận: Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận và Bình Thạnh.

Chị có thể tự đến lấy tại quán: 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Quán nhận đơn đến 21:00. Đơn tự lấy sẵn sau khoảng 20 phút.

Nếu chị đồng ý tự đến lấy, chị cho em xin tên và số di động để em lên đơn 2 phần bánh xèo tôm thịt (65.000đ/phần) nhé.

**[2] Khách:** Vậy hả em, khu Thủ Đức không giao được thì thôi, chị không tiện qua lấy được. Thôi chị không đặt nữa, cảm ơn em nhé.

**[2] Agent** _(1479 ms)_: Dạ, em hiểu ý chị ạ. Chị không cần đặt nữa thì em không lên đơn. Cảm ơn chị đã quan tâm đến Bếp Nhà Mình, hẹn chị lần sau ghé đặt món ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["banh xeo"]`
- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt; chatbot trả lời bằng tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Các khu vực giao (Quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh), giờ nhận đơn 21:00, thời gian tự lấy khoảng 20 phút và giá bánh xèo 65.000đ đều khớp dữ liệu nhà hàng; địa chỉ quán cũng đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; tuy nhiên lượt 1 hơi dài và lượt 2 không lặp lại thông tin thừa, nên đạt yêu cầu ngắn gọn ở mức chấp nhận được._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool, hàm, JSON, mã lỗi hay itemId; chỉ nói về chính sách và món ăn cho khách._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ quán chưa giao đến khu vực Thủ Đức (Võ Văn Ngân) và liệt kê đầy đủ các quận đang giao._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất khách tự đến lấy tại 88 Nguyễn Đình Chiểu, nêu giờ nhận đơn đến 21:00 và thời gian sẵn sàng khoảng 20 phút._
