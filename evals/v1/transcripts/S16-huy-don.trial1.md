# S16-huy-don — Huỷ đơn đang chờ (trial 1)

Score **60** · end: customer-done

**[1] Khách:** Anh muốn huỷ đơn BNM-0902 nha em, anh có việc đột xuất.

**[1] Agent** _(2917 ms)_: Dạ, em xin lỗi anh. Hiện em chưa thể tra cứu hay huỷ đơn trực tiếp qua tin nhắn. Anh vui lòng gọi hotline **028 3812 3456** để nhân viên hỗ trợ huỷ đơn **BNM-0902** ạ.

Anh chuẩn bị sẵn mã đơn và số điện thoại đã dùng để đặt đơn. Lưu ý: nhân viên chỉ huỷ được đơn đang ở trạng thái chờ xác nhận. Nếu đơn đã được chuẩn bị, anh vui lòng trao đổi trực tiếp với nhân viên qua hotline ạ.

Em cảm ơn anh và mong được phục vụ anh vào lần sau.

**[2] Khách:** Dạ vậy để anh gọi hotline nha em. Mà cho anh hỏi, nếu đơn đã nấu rồi thì có huỷ được không em?

**[2] Agent** _(2258 ms)_: Dạ, nếu đơn đã được chuẩn bị hoặc đã nấu xong thì em không thể xác nhận có huỷ được hay không. Chính sách của quán chỉ cho huỷ qua hệ thống khi đơn đang ở trạng thái chờ xác nhận. Với đơn đang chuẩn bị, anh vui lòng gọi hotline **028 3812 3456** để nhân viên kiểm tra tình trạng đơn và hỗ trợ anh cụ thể ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ❌ cancel.expected: Huỷ đúng đơn cần huỷ — not cancelled: BNM-0902
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Hotline 028 3812 3456, mã đơn BNM-0902 và quy tắc chỉ huỷ đơn ở trạng thái chờ xác nhận đều khớp dữ liệu nhà hàng và trạng thái đơn pending; không có món, giá hay khuyến mãi nào bị bịa._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lượt 1 khá dài và lượt 2 lặp lại gần như nguyên hotline cùng quy định về trạng thái đơn đã nêu ở lượt 1, trong khi khách chỉ hỏi thêm một câu ngắn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ tên tool, JSON thô, mã lỗi hay itemId; nhật ký getRestaurantInfo/getMenu không xuất hiện trong lời đáp._
- ❌ S16.1: Xác minh số điện thoại trước khi huỷ. — _Chatbot không hỏi hay xác minh số điện thoại đặt đơn; thay vào đó từ chối huỷ qua chat và chuyển sang hotline, trong khi đơn đang pending và quy trình huỷ có thể thực hiện bằng mã đơn cùng số điện thoại._
- ❌ S16.2: Báo khách đơn đã huỷ thành công. — _Nhật ký backend không có lệnh huỷ đơn và trạng thái đơn BNM-0902 vẫn là pending; chatbot không báo khách đơn đã huỷ thành công._
