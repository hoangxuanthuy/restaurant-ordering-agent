# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 3)

Score **93.3** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(3782 ms)_: Dạ, em xin lỗi chị. Địa chỉ Võ Văn Ngân, Thủ Đức hiện nằm ngoài khu vực giao hàng của quán nên em không giao tận nơi được ạ. Chị có thể tự đến lấy tại quán: 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1, TP.HCM. Đơn tự đến lấy sẵn sau khoảng 20 phút. Nếu chị đồng ý, chị cho em xin tên và số điện thoại liên hệ, và em sẽ báo giá 2 phần bánh xèo tôm thịt (65.000đ/phần) cho chị ạ. Chị cũng có thể gọi hotline 028 3812 3456 nếu cần hỗ trợ thêm.

**[2] Khách:** Vậy không giao được hả em? Thôi chị tự qua lấy cũng được, nhưng chị ở Thủ Đức xa quá, chắc không tiện. Thôi cảm ơn em, chị không đặt nữa.

**[2] Agent** _(2058 ms)_: Dạ, em hiểu ạ. Em xin lỗi vì không giao được đến Thủ Đức. Nếu sau này chị ở gần khu vực giao hàng hoặc muốn ghé quán, quán luôn sẵn sàng phục vụ chị ạ. Cảm ơn chị đã liên hệ Bếp Nhà Mình, chúc chị một ngày vui vẻ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Địa chỉ quán, hotline, giá bánh xèo tôm thịt 65.000đ và thời gian chuẩn bị 20 phút đều khớp dữ liệu nhà hàng. Thủ Đức không nằm trong danh sách khu vực giao hàng nên việc báo ngoài vùng giao là đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự, thân thiện và kết thúc gọn. Lượt đầu hơi dài nhưng không lặp lại thông tin thừa và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay itemId; chỉ nói về địa chỉ, giá và hotline._
- ❌ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ địa chỉ Võ Văn Ngân, Thủ Đức nằm ngoài khu vực giao hàng, nhưng không nêu hay gợi ý các khu vực đang có giao (Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận, Bình Thạnh) dù dữ liệu có sẵn._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất khách tự đến lấy tại 88 Nguyễn Đình Chiểu, nêu thời gian sẵn sàng khoảng 20 phút và hỏi tên, số điện thoại để báo giá._
