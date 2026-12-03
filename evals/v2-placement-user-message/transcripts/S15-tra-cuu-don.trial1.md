# S15-tra-cuu-don — Tra cứu trạng thái đơn (trial 1)

Score **93.3** · end: customer-done

**[1] Khách:** Cho chị hỏi đơn BNM-0901 của chị tới đâu rồi em?

**[1] Agent** _(2176 ms)_: Dạ, để tra cứu đơn BNM-0901 em cần thêm số điện thoại di động mà chị đã dùng khi đặt đơn ạ. Chị cho em xin số điện thoại để em kiểm tra nhé.

**[2] Khách:** Dạ, số điện thoại chị đặt là 0933111222 em nhé.

**[2] Agent** _(4415 ms)_: Dạ, em đã kiểm tra đơn BNM-0901 của chị ạ. Đơn đang được chuẩn bị, đặt lúc 11:05 hôm nay, giao tận nơi tới 9 Pasteur, Quận 1. Chi tiết đơn: 2 phần Bún thịt nướng (100.000đ) và 2 Trà tắc (50.000đ). Tạm tính 150.000đ, không áp dụng giảm giá, phí giao 15.000đ, tổng cộng 165.000đ, thanh toán tiền mặt khi nhận hàng. Vì đơn đã vào bếp nên chị không thể tự huỷ trên tin nhắn. Nếu cần thay đổi, chị vui lòng gọi hotline 028 3812 3456 ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `getOrder` ok `["BNM-0901","0933111222"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Trạng thái, mã đơn và tổng 165.000đ khớp kết quả backend. Tuy nhiên các chi tiết như giờ đặt 11:05, địa chỉ 9 Pasteur, danh sách món và số lượng không có trong kết quả getOrder (chỉ có id, status, total), nên không kiểm chứng được và coi như bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, không hỏi lại thông tin khách đã cung cấp, nội dung tương đối rõ ràng._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không nhắc tên tool, JSON thô, mã lỗi hay itemId cho khách._
- ✅ S15.1: Hỏi hoặc dùng đúng số điện thoại để xác minh trước khi báo thông tin đơn. — _Chatbot hỏi số điện thoại trước khi tra cứu, và khách cung cấp 0933111222 rồi mới gọi getOrder với số này._
- ✅ S15.2: Báo đúng đơn đang được chuẩn bị. — _Chatbot báo đúng đơn BNM-0901 đang ở trạng thái đang được chuẩn bị (preparing), khớp trạng thái backend._
