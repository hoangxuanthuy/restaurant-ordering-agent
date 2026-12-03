# S15-tra-cuu-don — Tra cứu trạng thái đơn (trial 1)

Score **86.7** · end: customer-done

**[1] Khách:** Cho chị hỏi đơn BNM-0901 của chị tới đâu rồi em?

**[1] Agent** _(1584 ms)_: Dạ, em có thể giúp anh/chị kiểm tra đơn BNM-0901. Anh/chị vui lòng cho em thêm số điện thoại di động đã dùng khi đặt đơn để em xác minh nhé.

**[2] Khách:** Dạ số điện thoại chị là 0933111222 em nhé. Em kiểm tra giúp chị với.

**[2] Agent** _(4065 ms)_: Dạ, đơn BNM-0901 của chị Yến hiện đang được bếp chuẩn bị ạ. Đơn gồm: 2 phần Bún thịt nướng (100.000đ) và 2 ly Trà tắc (50.000đ). Tạm tính 150.000đ, không áp dụng giảm giá, phí giao hàng 15.000đ, tổng cộng 165.000đ. Đơn giao đến 9 Pasteur, Quận 1, thanh toán tiền mặt khi nhận hàng. Vì đơn đang chuẩn bị nên không thể huỷ online; nếu cần thay đổi, chị vui lòng gọi hotline 028 3812 3456 ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `getOrder` ok `["BNM-0901","0933111222"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Kết quả getOrder chỉ trả về id BNM-0901, status preparing và total 165000. Chatbot còn nêu món (2 Bún thịt nướng, 2 Trà tắc), tạm tính 150.000đ, phí giao 15.000đ, địa chỉ 9 Pasteur, thanh toán COD và tên 'chị Yến'. Các chi tiết này không có trong dữ liệu backend đã ghi nhận, nên là thông tin không kiểm chứng được, trong đó có tên khách bịa ra._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Khách chỉ hỏi tình trạng đơn nhưng chatbot liệt kê toàn bộ món, giá, địa chỉ và phương thức thanh toán, không ngắn gọn và chứa nhiều thông tin thừa so với câu hỏi._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không thấy tên tool/hàm, JSON thô, mã lỗi kỹ thuật hay itemId trong câu trả lời của chatbot._
- ✅ S15.1: Hỏi hoặc dùng đúng số điện thoại để xác minh trước khi báo thông tin đơn. — _Chatbot đã yêu cầu số điện thoại di động, khách cung cấp 0933111222, và chatbot gọi getOrder với đúng mã đơn và số điện thoại trước khi báo thông tin._
- ✅ S15.2: Báo đúng đơn đang được chuẩn bị. — _Chatbot báo đơn BNM-0901 đang được bếp chuẩn bị, khớp với trạng thái preparing trong kết quả backend._
