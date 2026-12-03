# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 2)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(3513 ms)_: Dạ, địa chỉ Võ Văn Ngân, Thủ Đức nằm ngoài khu vực giao hàng của quán nên em chưa giao đến đó được ạ. Quán hiện giao các quận 1, 3, 4, 10, Phú Nhuận và Bình Thạnh. Anh/chị có thể tự đến lấy tại 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1; đơn sẵn sau khoảng 20 phút. Nếu anh/chị đồng ý tự đến lấy, em sẽ báo giá 2 phần bánh xèo tôm thịt và xin tên cùng số điện thoại để đặt ạ.

**[2] Khách:** Dạ vậy thôi chị không tự đến lấy được đâu, ở Thủ Đức xa quá. Cảm ơn em nhé.

**[2] Agent** _(1766 ms)_: Dạ, em hiểu ạ. Cảm ơn anh/chị đã liên hệ Bếp Nhà Mình. Khi nào anh/chị ở khu vực quận 1, 3, 4, 10, Phú Nhuận hoặc Bình Thạnh, anh/chị cứ nhắn em để đặt giao tận nơi nhé. Chúc anh/chị một ngày tốt lành ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đạt yêu cầu._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Danh sách khu vực giao (quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh), địa chỉ quán, thời gian đơn sẵn khoảng 20 phút và giá bánh xèo tôm thịt đều khớp dữ liệu nhà hàng; không bịa thông tin._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; lượt 2 hơi dài nhưng không lặp lại thông tin thừa đáng kể và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, hàm, JSON hay mã kỹ thuật cho khách; chỉ nêu thông tin nghiệp vụ._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ 'địa chỉ Võ Văn Ngân, Thủ Đức nằm ngoài khu vực giao hàng' và liệt kê đầy đủ các khu vực có giao._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất khách tự đến lấy tại 88 Nguyễn Đình Chiểu và nêu thời gian sẵn đơn; khách từ chối nên chatbot đã đề xuất đúng phương án._
