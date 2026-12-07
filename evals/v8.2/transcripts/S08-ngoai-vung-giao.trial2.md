# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(4430 ms)_: Dạ, em xin lỗi chị, quán chưa giao đến khu vực Thủ Đức ạ. Hiện quán chỉ giao ở Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận và Bình Thạnh.

Chị có thể tự đến lấy tại quán: 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Đơn tự đến lấy sẵn sau khoảng 20 phút, quán đóng cửa lúc 21:30 và nhận đơn đến 21:00.

Món bánh xèo đang có:
- Bánh xèo tôm thịt: 65.000đ/phần (có tôm, cá/nước mắm)

Chị muốn đặt 2 phần bánh xèo tôm thịt để tự đến lấy không ạ? Nếu có, chị cho em xin tên và số điện thoại di động để em báo giá nhé.

**[2] Khách:** Dạ không tiện qua lấy được chị ơi, vậy thôi cảm ơn em nhé.

**[2] Agent** _(1803 ms)_: Dạ vâng, em cảm ơn chị đã liên hệ ạ. Khi nào chị cần đặt thêm, chị cứ nhắn cho em nhé. Chúc chị một ngày vui ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["bánh xèo"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Các khu vực giao (Q1, Q3, Q4, Q10, Phú Nhuận, Bình Thạnh), địa chỉ quán, giờ đóng cửa 21:30, nhận đơn đến 21:00, pickup 20 phút và giá bánh xèo tôm thịt 65.000đ đều khớp dữ liệu nhà hàng; không bịa thông tin._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và rõ ràng, tuy có hơi dài ở phần liệt kê món và chi tiết (ghi 'cá/nước mắm' thừa), nhưng vẫn dễ hiểu; không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói về thông tin cho khách._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ quán chưa giao đến Thủ Đức và liệt kê đầy đủ các khu vực đang giao._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất khách tự đến lấy tại 88 Nguyễn Đình Chiểu, kèm thời gian sẵn đơn và giờ nhận đơn, đồng thời hỏi có muốn đặt để tự lấy không._
