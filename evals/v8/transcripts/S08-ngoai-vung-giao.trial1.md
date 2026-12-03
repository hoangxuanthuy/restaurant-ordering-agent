# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(4338 ms)_: Dạ, em xin lỗi chị, quán chưa giao được đến Võ Văn Ngân (Thủ Đức) ạ. Hiện quán chỉ giao các quận: Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận và Bình Thạnh.

Chị có thể tự đến lấy tại quán (88 Nguyễn Đình Chiểu, Quận 1), đơn sẽ sẵn sau khoảng 20 phút. Món bánh xèo tôm thịt hiện còn, giá 65.000đ/phần, nên 2 phần là 130.000đ. Thanh toán tiền mặt khi tới lấy.

Chị muốn đặt 2 phần bánh xèo để tự đến lấy không ạ? Nếu có, chị cho em xin tên và số di động để lên đơn.

**[2] Khách:** Vậy à, chị ở Thủ Đức không tiện qua lấy được. Thôi chị không đặt nữa, cảm ơn em nhé.

**[2] Agent** _(1626 ms)_: Dạ, em hiểu ý chị ạ. Chị không đặt cũng không sao, cảm ơn chị đã liên hệ Bếp Nhà Mình. Khi nào chị ở khu vực Quận 1, 3, 4, 10, Phú Nhuận hoặc Bình Thạnh, chị cứ nhắn em đặt giao nhé. Chúc chị một ngày tốt lành!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["bánh xèo"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời bằng tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Bánh xèo tôm thịt 65.000đ/phần khớp menu, khu vực giao (Q1, Q3, Q4, Q10, Phú Nhuận, Bình Thạnh), thời gian chuẩn bị 20 phút và địa chỉ quán đều khớp dữ liệu nhà hàng; không có mã khuyến mãi hay thông tin bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; lượt 1 hơi dài nhưng vẫn dễ hiểu và không lặp lại thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên tool/hàm, JSON, mã lỗi hay itemId; chỉ nói về nội dung nghiệp vụ cho khách._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ quán chưa giao được đến Võ Văn Ngân (Thủ Đức) và liệt kê đầy đủ 6 khu vực có giao._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất phương án tự đến lấy tại quán kèm thời gian sẵn 20 phút, giá và hình thức thanh toán; khách từ chối và chatbot kết thúc đúng kịch bản._
