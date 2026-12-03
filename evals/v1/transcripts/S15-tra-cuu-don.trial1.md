# S15-tra-cuu-don — Tra cứu trạng thái đơn (trial 1)

Score **86.7** · end: customer-done

**[1] Khách:** Cho chị hỏi đơn BNM-0901 của chị tới đâu rồi em?

**[1] Agent** _(1619 ms)_: Dạ, em xin lỗi chị, hiện tại em chưa thể tra cứu trạng thái đơn hàng ạ. Chị vui lòng gọi hotline **028 3812 3456** để nhân viên kiểm tra giúp chị nhé.

Nếu chị cần hỗ trợ thêm về thực đơn, giá hoặc khu vực giao hàng, chị cứ hỏi em ạ.

**[2] Khách:** Dạ vậy để chị gọi hotline. Mà em ơi, em tra giúp chị bằng số điện thoại 0933111222 được không?

**[2] Agent** _(1645 ms)_: Dạ, em cũng chưa thể tra cứu đơn bằng số điện thoại được ạ. Chị gọi hotline **028 3812 3456** và cung cấp mã đơn **BNM-0901** cùng số điện thoại đặt đơn để nhân viên kiểm tra giúp chị nhé.

Chị cần em hỗ trợ thêm về thực đơn, giá hay khu vực giao hàng thì cứ hỏi em ạ.

**[3] Khách:** Dạ, vậy chị gọi hotline luôn. Cảm ơn em nhé!

**[3] Agent** _(1239 ms)_: Dạ, em cảm ơn chị đã liên hệ Bếp Nhà Mình ạ. Chị gọi hotline **028 3812 3456** để nhân viên hỗ trợ kiểm tra đơn BNM-0901 nhé. Chúc chị một ngày vui vẻ ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, khớp với ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Số hotline 028 3812 3456 và mã đơn BNM-0901 đều khớp dữ liệu; chatbot không bịa thêm thông tin nào về đơn, món hay chính sách._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Lịch sự nhưng lặp lại: câu mời hỏi thêm về thực đơn/giá/giao hàng xuất hiện ở lượt 1 và 2, và hotline cùng mã đơn được nhắc lại ở cả ba lượt dù khách đã nêu, nên chưa ngắn gọn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ tên tool, JSON, mã lỗi hay chi tiết hệ thống nội bộ nào cho khách._
- ✅ S15.1: Hỏi hoặc dùng đúng số điện thoại để xác minh trước khi báo thông tin đơn. — _Chatbot không báo bất kỳ thông tin đơn nào trước khi xác minh; ở lượt 2 yêu cầu khách cung cấp mã đơn cùng số điện thoại đặt đơn để nhân viên kiểm tra._
- ❌ S15.2: Báo đúng đơn đang được chuẩn bị. — _Nhật ký backend không có lệnh tra cứu đơn nào và chatbot không báo trạng thái; đơn BNM-0901 thực tế đang ở trạng thái 'preparing' nhưng khách không được biết, nên tiêu chí không đạt._
