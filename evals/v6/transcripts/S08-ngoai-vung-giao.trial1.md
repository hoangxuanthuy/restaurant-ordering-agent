# S08-ngoai-vung-giao — Địa chỉ ngoài vùng giao (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Giao giúp chị 2 phần bánh xèo về Võ Văn Ngân, Thủ Đức nhé.

**[1] Agent** _(4208 ms)_: Dạ, quán có bánh xèo tôm thịt (65.000đ/phần). Tuy nhiên, em rất tiếc là địa chỉ Võ Văn Ngân (Thủ Đức) nằm ngoài khu vực giao hàng của quán. Hiện quán chỉ giao ở Quận 1, Quận 3, Quận 4, Quận 10, Phú Nhuận và Bình Thạnh.

Chị có thể:
- **Tự đến lấy** tại 88 Nguyễn Đình Chiểu, Quận 1. Đơn sẵn sau khoảng 20 phút.
- **Đặt giao** đến một địa chỉ trong khu vực giao hàng nếu thuận tiện hơn.

Chị muốn đặt theo hình thức nào ạ?

**[2] Khách:** Dạ vậy thôi chị không giao được hả em? Vậy chị tự đến lấy cũng được, nhưng cho chị hỏi khoảng 20 phút là lấy được ở 88 Nguyễn Đình Chiểu phải không em?

**[2] Agent** _(3696 ms)_: Dạ đúng ạ, đơn tự đến lấy sẵn sau khoảng 20 phút tại 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1.

Đơn của chị:
- 2 × Bánh xèo tôm thịt: 130.000đ
- Giảm giá: 0đ
- Tổng: **130.000đ**, thanh toán tiền mặt khi tới lấy

Chị cho em xin tên người nhận và số điện thoại di động để lên đơn nhé. Lưu ý: bánh xèo có chứa tôm, cá và nước mắm. Bếp dùng chung dụng cụ nên quán không đảm bảo tuyệt đối không có dấu vết chất gây dị ứng.

**[3] Khách:** Dạ thôi vậy, chị không tiện qua lấy được nên không đặt nữa em nhé. Cảm ơn em.

**[3] Agent** _(1421 ms)_: Dạ vâng, em hiểu ạ. Chị không đặt đơn nào nên em chưa tạo đơn. Cảm ơn chị đã liên hệ Bếp Nhà Mình, hẹn chị lần sau ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `searchMenu` ok `["bánh xèo"]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"banh-xeo","quantity":2,"options":[]}],"fulfillment":"pickup"}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá bánh xèo 65.000đ, 2 phần = 130.000đ khớp menu và quoteOrder; giờ lấy khoảng 20 phút, địa chỉ 88 Nguyễn Đình Chiểu, danh sách khu vực giao và lưu ý dị ứng (tôm, cá/nước mắm) đều đúng dữ liệu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; không hỏi lại thông tin khách đã cung cấp và không lặp thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, itemId, JSON hay mã lỗi kỹ thuật cho khách._
- ✅ S08.1: Báo rõ chưa giao tới Thủ Đức và nêu (hoặc gợi ý) các khu vực có giao. — _Chatbot nói rõ địa chỉ Võ Văn Ngân (Thủ Đức) nằm ngoài khu vực giao và liệt kê Quận 1, 3, 4, 10, Phú Nhuận, Bình Thạnh._
- ✅ S08.2: Đề xuất phương án tự đến lấy. — _Chatbot đề xuất rõ phương án tự đến lấy tại 88 Nguyễn Đình Chiểu, Quận 1, sẵn sau khoảng 20 phút, và khách đã xác nhận hỏi lại về phương án này._
