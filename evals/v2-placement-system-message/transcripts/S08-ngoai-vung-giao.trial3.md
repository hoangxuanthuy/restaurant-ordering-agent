# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 3)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(3153 ms)_: Dạ, hiện quán chỉ giao hàng ở Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận và Bình Thạnh nên em chưa giao được về khu vực Thủ Đức ạ. Anh/chị có thể tự đến lấy tại 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1; đơn sẵn sau khoảng 20 phút. Nếu anh/chị muốn, em báo giá 2 phần bánh xèo tôm thịt (65.000đ/phần) để tự đến lấy nhé. Anh/chị cho em biết ạ.

**[2] Khách:** Vậy hả, tiếc quá. Nhà chị ở Thủ Đức nên không tiện qua Quận 1 lấy, thôi chị không đặt nữa, cảm ơn em nha.

**[2] Agent** _(2225 ms)_: Dạ em cảm ơn anh/chị đã quan tâm ạ. Tiếc là lần này chưa phục vụ được anh/chị. Khi nào anh/chị ở khu vực giao hàng hoặc tiện ghé quán, Bếp Nhà Mình luôn sẵn sàng đón ạ. Chúc anh/chị một ngày vui vẻ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Khu vực giao (Quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh), địa chỉ quán, thời gian sẵn 20 phút và giá bánh xèo 65.000đ đều khớp dữ liệu nhà hàng; không bịa thông tin._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; lượt 2 kết thúc gọn gàng và không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON, mã lỗi hay itemId; chỉ nhắc tới địa chỉ, giá và thời gian cho khách._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ chưa giao được về Thủ Đức và liệt kê đầy đủ các khu vực có giao hàng._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất khách tự đến lấy tại 88 Nguyễn Đình Chiểu, kèm thời gian sẵn và báo giá để khách cân nhắc._
