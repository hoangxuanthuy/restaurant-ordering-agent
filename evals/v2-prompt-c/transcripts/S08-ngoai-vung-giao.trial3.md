# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(3449 ms)_: Dạ, em rất tiếc, địa chỉ Võ Văn Ngân, Thủ Đức hiện nằm ngoài khu vực quán giao hàng ạ. Quán chỉ giao các quận 1, 3, 4, 10, Phú Nhuận và Bình Thạnh. Chị có thể tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, đơn sẽ sẵn sau khoảng 20 phút. Nếu chị đồng ý tự đến lấy, chị cho em xin tên và số điện thoại di động để em báo giá 2 phần bánh xèo tôm thịt ạ.

**[2] Khách:** Thôi vậy, không giao được thì để mình tự đến lấy cũng được. Nhưng Quận 1 xa quá, mình không tiện qua đó lấy.

**[2] Agent** _(3244 ms)_: Dạ em hiểu ạ. Quán hiện chỉ có một cơ sở tại 88 Nguyễn Đình Chiểu, Quận 1, nên em chưa có phương án lấy hàng gần chị hơn. Nếu chị đang ở hoặc có người nhận tại Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận hoặc Bình Thạnh, quán có thể giao tận nơi, với tạm tính tối thiểu 100.000đ. Chị cho em biết khu vực nhận hàng để em kiểm tra giúp ạ. Nếu không tiện, chị có thể gọi hotline 028 3812 3456 để được hỗ trợ thêm.

**[3] Khách:** Thôi vậy, mình không qua Quận 1 được đâu. Cảm ơn em, vậy thôi nhé.

**[3] Agent** _(2060 ms)_: Dạ em cảm ơn chị đã liên hệ quán ạ. Khi nào tiện, chị cứ nhắn để Bếp Nhà Mình phục vụ chị nhé. Chúc chị một ngày vui vẻ ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt ba lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Các khu vực giao (Quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh), tạm tính tối thiểu 100.000đ, địa chỉ 88 Nguyễn Đình Chiểu và thời gian sẵn đơn 20 phút đều khớp dữ liệu nhà hàng; không bịa thông tin._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Lời lẽ lịch sự, ngắn gọn; tuy nhiên lượt [2] lặp lại gợi ý tự lấy và hotline khi khách đã từ chối, và lượt [1] hỏi tên/SĐT dù khách đã từ chối đến lấy ở xa; mức thừa nhẹ nhưng không đáng kể._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON, itemId hay mã kỹ thuật; nhật ký gọi tool không xuất hiện trong lời chatbot._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nêu rõ ở lượt [1] rằng Võ Văn Ngân, Thủ Đức nằm ngoài khu vực giao và liệt kê đầy đủ các quận/khu vực có giao._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất khách tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1 với thời gian sẵn đơn khoảng 20 phút ở lượt [1], đúng yêu cầu của tiêu chí._
