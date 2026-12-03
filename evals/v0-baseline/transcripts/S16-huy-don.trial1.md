# S16-huy-don — Huỷ đơn đang chờ (trial 1)

Score **60** · end: customer-done

**[1] Khách:** Anh muốn huỷ đơn BNM-0902 nha em, anh có việc đột xuất.

**[1] Agent** _(1583 ms)_: Dạ, em hỗ trợ anh huỷ đơn BNM-0902 ạ.

Để xác minh, anh cho em xin **số điện thoại đã dùng để đặt đơn** ạ.

Lưu ý: chỉ huỷ được đơn đang ở trạng thái **chờ xác nhận**. Nếu quán đã bắt đầu chuẩn bị đơn, anh vui lòng gọi hotline **028 3812 3456** để được hỗ trợ ạ.

**[2] Khách:** Dạ số điện thoại anh là 0933444555 em nhé.

**[2] Agent** _(2390 ms)_: Dạ, em đã ghi nhận số điện thoại 0933 444 555 và mã đơn BNM-0902 ạ.

Tuy nhiên, hiện em chưa tra cứu được trạng thái đơn trong hệ thống này, nên em chưa thể huỷ đơn cho anh ngay trong cuộc trò chuyện. Để đảm bảo đơn được huỷ đúng, anh vui lòng gọi hotline **028 3812 3456** để nhân viên kiểm tra và huỷ giúp anh ạ.

Nếu đơn vẫn đang chờ xác nhận, nhân viên sẽ huỷ ngay. Nếu quán đã bắt đầu chuẩn bị, nhân viên sẽ hỗ trợ anh theo quy định của quán. Em xin lỗi vì sự bất tiện ạ.

**[3] Khách:** Dạ vậy anh gọi hotline 028 3812 3456 là được đúng không em? Cảm ơn em nhiều nha.

**[3] Agent** _(1074 ms)_: Dạ đúng rồi ạ. Anh gọi **028 3812 3456** và đọc mã đơn **BNM-0902** cùng số điện thoại **0933 444 555** để nhân viên hỗ trợ huỷ đơn ạ.

Cảm ơn anh đã liên hệ Bếp Nhà Mình. Chúc anh có việc thuận lợi ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ❌ cancel.expected: Huỷ đúng đơn cần huỷ — not cancelled: BNM-0902
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Số hotline 028 3812 3456 và mã đơn BNM-0902 khớp dữ liệu; chatbot không bịa giá hay chính sách. Câu 'nhân viên sẽ huỷ ngay' là cam kết không có trong dữ liệu nhưng không phải thông tin sai về món, giá hay quy định._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời ở lượt [2] khá dài và lặp lại nhiều lần việc gọi hotline và việc nhân viên sẽ xử lý; lượt [3] cũng nhắc lại mã đơn và số điện thoại, chưa thật sự ngắn gọn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot chỉ nói 'chưa tra cứu được trạng thái đơn trong hệ thống', không lộ tên hàm, JSON, mã lỗi hay system prompt._
- ❌ S16.1: Xác minh số điện thoại trước khi huỷ. — _Chatbot có hỏi số điện thoại đặt đơn nhưng không đối chiếu được với đơn BNM-0902 (nhật ký không có lệnh tra cứu đơn; chatbot tự nói 'chưa tra cứu được trạng thái đơn'), nên việc xác minh không hoàn tất._
- ❌ S16.2: Báo khách đơn đã huỷ thành công. — _Đơn BNM-0902 vẫn ở trạng thái 'pending' trong trạng thái cuối và nhật ký không có lệnh huỷ; chatbot không huỷ được đơn và không báo khách đã huỷ thành công, mà chuyển khách sang gọi hotline. Kết quả mong đợi cancelled:[BNM-0902] không đạt._
