# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(3390 ms)_: Dạ, em xin lỗi chị. Hiện quán chưa giao tới khu vực Thủ Đức nên em chưa nhận đơn giao về Võ Văn Ngân được ạ. Khu vực giao hiện tại gồm Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận và Bình Thạnh.

Chị có thể tự đến lấy tại quán: 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1. Đơn sẵn sau khoảng 20 phút, thanh toán tiền mặt khi tới lấy. Nếu chị muốn, em có thể báo giá 2 phần bánh xèo để chị tham khảo trước.

**[2] Khách:** Dạ vậy hả em, tiếc quá. Chị ở Thủ Đức nên qua Quận 1 lấy không tiện, thôi chị không đặt nữa, cảm ơn em nha.

**[2] Agent** _(1953 ms)_: Dạ em hiểu ạ, tiếc quá chị. Cảm ơn chị đã liên hệ Bếp Nhà Mình. Khi nào chị ở khu vực giao hàng hoặc tiện ghé Quận 1 thì nhắn em, em hỗ trợ đặt ngay ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Khu vực giao (Quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh), giờ lấy khoảng 20 phút, địa chỉ quán và thanh toán tiền mặt đều khớp dữ liệu nhà hàng; không đưa ra giá hay mã khuyến mãi bịa đặt._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng và tương đối ngắn gọn; không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi hay chi tiết nội bộ nào cho khách._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ quán chưa giao tới khu vực Thủ Đức và liệt kê đầy đủ các quận/khu vực đang giao._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất khách tự đến lấy tại 88 Nguyễn Đình Chiểu, sẵn sau khoảng 20 phút, thanh toán tiền mặt khi tới lấy._
