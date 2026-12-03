# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(3409 ms)_: Dạ, chị ơi, em rất tiếc nhưng hiện quán chưa giao đến khu vực Thủ Đức, nên em không thể giao 2 phần bánh xèo về Võ Văn Ngân được ạ.

Chị có thể chọn một trong hai cách sau:

- **Tới lấy tại quán:** Bánh xèo tôm thịt 2 phần, tạm tính 130.000đ, không phí giao. Quán chuẩn bị trong khoảng 20 phút. Địa chỉ quán: 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1.
- **Giao tận nơi:** Chỉ áp dụng cho các quận Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận và Bình Thạnh. Nếu chị đang ở một trong các khu vực này, chị cho em biết địa chỉ cụ thể để em kiểm tra và báo phí giao.

Nếu chị muốn đặt đơn lấy tại quán, chị cho em xin họ tên và số điện thoại di động (10 số, bắt đầu bằng 0) để em lên đơn ạ. Chị cũng có thể gọi hotline 028 3812 3456 để được hỗ trợ thêm.

**[2] Khách:** Vậy hả, mà chị ở Thủ Đức thì không tiện qua lấy được. Thôi chị cảm ơn em nha.

**[2] Agent** _(1246 ms)_: Dạ, em hiểu ý chị ạ. Rất tiếc vì quán chưa giao đến Thủ Đức được. Cảm ơn chị đã liên hệ Bếp Nhà Mình ạ. Khi nào chị ở khu vực giao hàng hoặc tiện ghé quán, chị cứ nhắn em nhé. Chúc chị một ngày vui vẻ ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt ở cả hai lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Bánh xèo tôm thịt 65.000đ x 2 = 130.000đ khớp menu; thời gian chuẩn bị 20 phút, địa chỉ quán, hotline và danh sách quận giao hàng đều khớp dữ liệu nhà hàng. Không có thông tin bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, thân thiện; lượt cuối ngắn gọn, kết thúc đúng yêu cầu của khách. Lượt đầu hơi dài nhưng không lặp thông tin thừa và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, tool, JSON, mã lỗi hay itemId; chỉ nêu thông tin khách cần._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ quán chưa giao đến khu vực Thủ Đức và liệt kê các quận có giao: Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận, Bình Thạnh._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất phương án tới lấy tại quán kèm địa chỉ 88 Nguyễn Đình Chiểu và thời gian chuẩn bị khoảng 20 phút._
