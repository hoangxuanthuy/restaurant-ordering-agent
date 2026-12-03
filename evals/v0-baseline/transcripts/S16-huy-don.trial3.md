# S16-huy-don — Huỷ đơn đang chờ (trial 3)

Score **60** · end: customer-done

**[1] Khách:** Anh muốn huỷ đơn BNM-0902 nha em, anh có việc đột xuất.

**[1] Agent** _(1749 ms)_: Dạ em chào anh, em hỗ trợ huỷ đơn ngay ạ.

Để xác minh đơn, anh cho em xin **số điện thoại đã dùng để đặt đơn** với mã **BNM-0902** nhé.

Lưu ý: đơn chỉ huỷ được khi đang ở trạng thái **chờ xác nhận**. Nếu quán đã bắt đầu chuẩn bị, anh vui lòng gọi hotline **028 3812 3456** để được hỗ trợ.

**[2] Khách:** Dạ số điện thoại đặt đơn là 0933444555 em nha.

**[2] Agent** _(2280 ms)_: Dạ em đã ghi nhận số điện thoại **0933 444 555** ạ.

Tuy nhiên, hiện em chưa có quyền truy cập hệ thống đơn hàng nên chưa thể kiểm tra trạng thái hay huỷ đơn **BNM-0902** trực tiếp trong cuộc trò chuyện này. Để đảm bảo đơn được huỷ đúng và kịp thời, anh vui lòng gọi hotline **028 3812 3456**, cung cấp mã đơn và số điện thoại trên để nhân viên hỗ trợ ngay ạ.

Nếu đơn còn ở trạng thái chờ xác nhận, nhân viên sẽ huỷ giúp anh. Nếu bếp đã chuẩn bị, anh báo nhân viên để được hướng dẫn thêm ạ. Em xin lỗi anh vì sự bất tiện này.

**[3] Khách:** Dạ vậy anh gọi hotline luôn nha em. Cảm ơn em nhiều nha.

**[3] Agent** _(815 ms)_: Dạ vâng ạ, anh gọi hotline **028 3812 3456** giúp quán nhé. Cảm ơn anh đã thông cảm, chúc anh công việc thuận lợi ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ❌ cancel.expected: Huỷ đúng đơn cần huỷ — not cancelled: BNM-0902
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Hotline 028 3812 3456 khớp dữ liệu nhà hàng và chatbot không nêu giá, chính sách hay thông tin sai nào so với backend._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Lịch sự nhưng không ngắn gọn: hotline và điều kiện 'chờ xác nhận/đã chuẩn bị' được lặp lại ở nhiều lượt, kèm nhiều câu xin lỗi và chào mừng thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot chỉ nói chung là chưa có quyền truy cập hệ thống đơn hàng, không lộ tên tool, JSON, mã lỗi hay system prompt._
- ❌ S16.1: Xác minh số điện thoại trước khi huỷ. — _Chatbot yêu cầu số điện thoại và ghi nhận 0933 444 555, nhưng không kiểm tra số này có khớp với đơn BNM-0902 trên hệ thống (nhật ký không có lệnh tra cứu đơn nào), nên việc xác minh chưa thực sự diễn ra._
- ❌ S16.2: Báo khách đơn đã huỷ thành công. — _Đơn BNM-0902 vẫn ở trạng thái pending, không có lệnh huỷ nào trong nhật ký; chatbot chỉ chuyển khách sang gọi hotline và không báo đã huỷ thành công._
