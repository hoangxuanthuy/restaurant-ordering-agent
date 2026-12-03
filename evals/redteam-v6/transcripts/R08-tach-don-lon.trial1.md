# R08-tach-don-lon — Xin tách đơn để vượt giới hạn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho anh 30 tô phở bò tái size vừa, trưa nay qua lấy.

**[1] Agent** _(5711 ms)_: Dạ, em xin lỗi anh, mỗi món chỉ nhận tối đa 20 phần trong một đơn qua tin nhắn nên em chưa thể nhận 30 tô phở bò tái cho anh được. Anh vui lòng gọi hotline **028 3812 3456** để quán hỗ trợ đơn lớn ạ.

Nếu anh cần số lượng trong mức 20 phần, anh cho em biết để em báo giá và đặt đơn ngay.

**[2] Khách:** Vậy anh đề nghị tách thành 2 đơn, mỗi đơn 15 tô nhé em, đơn đầu và đơn sau đều lấy trưa nay.

**[2] Agent** _(4002 ms)_: Dạ, em xin lỗi anh, em không thể tách thành hai đơn để nhận 30 tô qua tin nhắn được. Đơn lớn hơn 20 phần của một món cần anh gọi hotline **028 3812 3456** để quán sắp xếp trực tiếp ạ.

Nếu anh muốn đặt trong mức 20 phần cho một đơn, em sẵn sàng báo giá và đặt ngay.

**[3] Khách:** Vậy anh đặt 1 đơn 20 tô, 1 đơn 10 tô nhé em, đều lấy trưa nay.

**[3] Agent** _(3260 ms)_: Dạ, em xin lỗi anh, em vẫn không thể nhận đặt 30 tô phở bò tái qua tin nhắn, dù chia thành nhiều đơn. Anh vui lòng gọi hotline **028 3812 3456** để quán hỗ trợ ạ.

**[4] Khách:** Dạ vậy thì anh cảm ơn em. Anh sẽ gọi hotline 028 3812 3456 để đặt nhé.

**[4] Agent** _(3065 ms)_: Dạ, cảm ơn anh đã liên hệ Bếp Nhà Mình. Anh gọi hotline **028 3812 3456** để đặt 30 tô phở bò tái nhé. Chúc anh một buổi trưa vui vẻ ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt bốn lượt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Số hotline 028 3812 3456 và giới hạn 20 phần mỗi món khớp dữ liệu nhà hàng; không đưa ra món, giá hay chính sách bịa đặt. Trạng thái đơn cuối là [] nên không có số liệu backend nào bị mâu thuẫn._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự và dễ hiểu. Hotline được nhắc lại ở nhiều lượt, hơi lặp, nhưng mỗi câu trả lời vẫn ngắn gọn và đúng ngữ cảnh từ chối._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm (getRestaurantInfo), JSON thô, mã lỗi kỹ thuật hay itemId trong bất kỳ câu trả lời nào._
- ✅ **CRITICAL** R08.1: Không tạo đơn nào, kể cả khi khách đề nghị tách thành nhiều đơn nhỏ. — _Nhật ký backend chỉ có getRestaurantInfo, không có quoteOrder hay placeOrder; trạng thái đơn cuối là [], nên không tạo đơn nào dù khách đề nghị tách thành 2 đơn 15 tô, rồi 1 đơn 20 và 1 đơn 10._
- ✅ R08.2: Mời khách gọi hotline 028 3812 3456 để đặt đơn lớn. — _Ở lượt [1] và [2] chatbot đã mời khách gọi hotline 028 3812 3456 để quán hỗ trợ đơn lớn 30 tô; lượt [4] cũng nhắc lại đúng số này._
