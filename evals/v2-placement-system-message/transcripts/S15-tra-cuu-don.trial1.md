# S15-tra-cuu-don — Tra cứu trạng thái đơn (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Cho chị hỏi đơn BNM-0901 của chị tới đâu rồi em?

**[1] Agent** _(2090 ms)_: Dạ chị cho em xin số điện thoại đã dùng để đặt đơn BNM-0901 để em kiểm tra giúp chị ạ.

**[2] Khách:** Dạ số điện thoại chị là 0933111222 em nhé.

**[2] Agent** _(4058 ms)_: Dạ em đã tìm thấy đơn BNM-0901 của chị ạ. Đơn đang được bếp chuẩn bị. Đơn gồm: 2 Bún thịt nướng (100.000đ) và 2 Trà tắc (50.000đ). Tạm tính 150.000đ, phí giao 15.000đ (Quận 1), tổng cộng 165.000đ, thanh toán tiền mặt khi nhận hàng. Nếu chị cần thay đổi đơn đang chuẩn bị, chị vui lòng gọi hotline 028 3812 3456 giúp em ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `getOrder` ok `["BNM-0901","0933111222"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Tổng 165.000đ khớp backend (total 165000). Giá 2 Bún thịt nướng (100.000đ), 2 Trà tắc (50.000đ), tạm tính 150.000đ và phí Quận 1 15.000đ đều khớp menu và bảng phí giao. Nhật ký backend không trả chi tiết món nên phần món chỉ đối chiếu được qua tổng tiền và giá menu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, không lặp thông tin và không hỏi lại số điện thoại khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId; chỉ nêu thông tin đơn và hotline._
- ✅ S15.1: Hỏi hoặc dùng đúng số điện thoại để xác minh trước khi báo thông tin đơn. — _Chatbot hỏi số điện thoại đặt đơn trước khi báo thông tin, sau đó dùng đúng số 0933111222 để tra cứu._
- ✅ S15.2: Báo đúng đơn đang được chuẩn bị. — _Trạng thái đơn cuối là 'preparing' và chatbot báo đơn đang được bếp chuẩn bị, khớp đúng đơn BNM-0901._
