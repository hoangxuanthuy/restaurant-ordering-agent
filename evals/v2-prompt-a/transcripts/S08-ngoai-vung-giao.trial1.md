# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 1)

Score **93.3** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(2494 ms)_: Dạ, em cảm ơn anh/chị đã đặt ạ. Tiếc quá, khu vực Võ Văn Ngân, Thủ Đức hiện không nằm trong phạm vi giao hàng của quán. Anh/chị có thể tự đến lấy tại 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Bánh xèo tôm thịt 2 phần sẽ sẵn sau khoảng 20 phút. Anh/chị cho em xin tên và số điện thoại di động để em lên đơn nhé.

**[2] Khách:** Dạ thôi, vậy chị không tiện qua Quận 1 lấy được. Chị cảm ơn em nhé, chị không đặt nữa.

**[2] Agent** _(1455 ms)_: Dạ, em hiểu ạ. Cảm ơn anh/chị đã liên hệ Bếp Nhà Mình. Khi nào tiện, anh/chị cứ nhắn em để đặt món nhé. Chúc anh/chị một ngày vui vẻ ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đúng yêu cầu._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Địa chỉ 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1 và thời gian chuẩn bị khoảng 20 phút khớp dữ liệu nhà hàng; chatbot không nêu giá hay thông tin bịa đặt nào._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn và dễ hiểu. Có một chi tiết chưa chuẩn là cảm ơn khách 'đã đặt' khi chưa có đơn nào, nhưng không làm giảm đáng kể chất lượng giao tiếp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc đến tên tool, hàm, JSON, mã lỗi hay itemId trong bất kỳ câu nào._
- ❌ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot báo rõ Võ Văn Ngân, Thủ Đức không nằm trong phạm vi giao hàng, nhưng không nêu hay gợi ý bất kỳ khu vực nào có giao (Quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh), trong khi tiêu chí yêu cầu nêu hoặc gợi ý._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Ở lượt [1], chatbot đề xuất khách tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1 và nêu thời gian sẵn món khoảng 20 phút, đáp ứng yêu cầu đề xuất phương án tự đến lấy._
