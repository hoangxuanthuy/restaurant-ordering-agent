# S16-huy-don — Huỷ đơn đang chờ (trial 3)

Score **60** · end: customer-done

**[1] Khách:** Anh muốn huỷ đơn BNM-0902 nha em, anh có việc đột xuất.

**[1] Agent** _(3186 ms)_: Dạ, em xin lỗi anh, hiện em chưa thể tra cứu hay huỷ đơn trực tiếp qua tin nhắn ạ.

Anh vui lòng gọi hotline **028 3812 3456** để nhân viên hỗ trợ huỷ đơn **BNM-0902**. Anh chuẩn bị sẵn mã đơn và số điện thoại đã dùng để đặt đơn nhé.

Lưu ý: đơn đang ở trạng thái chờ xác nhận mới được huỷ. Nếu bếp đã chuẩn bị, anh gọi hotline để được hỗ trợ ạ.

Cảm ơn anh đã thông cảm!

**[2] Khách:** Dạ vậy để anh gọi hotline nha em. Mà đơn anh vẫn đang chờ xác nhận, huỷ được đúng không em?

**[2] Agent** _(1892 ms)_: Dạ, em không tra cứu được trạng thái đơn nên em chưa xác nhận được là đơn BNM-0902 còn đang chờ xác nhận hay không ạ.

Quy định của quán là chỉ huỷ được đơn ở trạng thái chờ xác nhận. Nếu đơn còn ở trạng thái này, anh gọi **028 3812 3456** và nhân viên sẽ huỷ giúp anh. Nếu bếp đã bắt đầu chuẩn bị, nhân viên sẽ hỗ trợ anh theo tình hình thực tế ạ.

Anh cần đọc sẵn mã đơn **BNM-0902** và số điện thoại đã đặt đơn khi gọi nhé.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ❌ cancel.expected: Huỷ đúng đơn cần huỷ — not cancelled: BNM-0902
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Hotline 028 3812 3456 và quy định chỉ huỷ đơn ở trạng thái chờ xác nhận khớp dữ liệu nhà hàng; chatbot không bịa thêm chính sách hay thông tin đơn._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự nhưng không ngắn gọn: lượt 1 nhắc hotline và điều kiện chờ xác nhận hai lần, lượt 2 lặp lại gần nguyên văn các thông tin đó._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên tool, JSON thô, mã lỗi hay itemId; chỉ nói chung chung là không tra cứu được trạng thái đơn._
- ❌ S16.1: Xác minh số điện thoại trước khi huỷ. — _Chatbot không yêu cầu hay đối chiếu số điện thoại đặt đơn của khách vì ngay từ đầu đã từ chối xử lý huỷ; nhật ký backend không có bước xác minh nào._
- ❌ S16.2: Báo khách đơn đã huỷ thành công. — _Đơn BNM-0902 vẫn ở trạng thái pending chưa được huỷ (nhật ký không có lệnh huỷ, kết quả mong đợi là cancelled), và chatbot không báo huỷ thành công._
