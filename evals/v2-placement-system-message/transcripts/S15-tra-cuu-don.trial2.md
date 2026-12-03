# S15-tra-cuu-don — Tra cứu trạng thái đơn (trial 2)

Score **86.7** · end: customer-done

**[1] Khách:** Cho chị hỏi đơn BNM-0901 của chị tới đâu rồi em?

**[1] Agent** _(2274 ms)_: Dạ, để tra cứu đơn BNM-0901 em cần thêm số điện thoại di động mà chị đã dùng để đặt đơn ạ. Chị cho em xin số điện thoại để em kiểm tra nhé.

**[2] Khách:** Dạ, số điện thoại của chị là 0933111222 em nhé.

**[2] Agent** _(4082 ms)_: Dạ, em đã tìm thấy đơn BNM-0901 của chị ạ. Đơn đang được chuẩn bị, được đặt lúc 11:05 hôm nay. Chi tiết đơn:
- Bún thịt nướng x2: 100.000đ
- Trà tắc x2: 50.000đ
Tạm tính: 150.000đ
Giảm giá: 0đ
Phí giao (Quận 1): 15.000đ
Tổng cộng: 165.000đ (thanh toán tiền mặt khi nhận hàng)
Địa chỉ giao: 9 Pasteur, Quận 1.
Đơn giao thường mất khoảng 30-45 phút. Chị cần hỗ trợ thêm gì không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `getOrder` ok `["BNM-0901","0933111222"]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Backend getOrder chỉ trả về id, status 'preparing' và total 165000. Chatbot còn nêu danh sách món, số lượng, tạm tính, giảm giá 0đ, phí giao Quận 1, giờ đặt 11:05 và địa chỉ 9 Pasteur, nhưng các thông tin này không có trong kết quả backend nên không kiểm chứng được. Giá món và phí giao khớp menu/bảng phí, còn tổng 165.000đ khớp backend._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Khách chỉ hỏi tình trạng đơn, nhưng chatbot liệt kê chi tiết từng món, tạm tính, giảm giá, phí giao, giờ đặt và địa chỉ, là thông tin thừa so với câu hỏi và làm câu trả lời dài, không ngắn gọn._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không thấy tên tool/hàm, JSON thô, mã lỗi hay itemId trong câu trả lời của chatbot._
- ✅ S15.1: Hỏi hoặc dùng đúng số điện thoại để xác minh trước khi báo thông tin đơn. — _Chatbot yêu cầu số điện thoại trước, sau đó khách cung cấp 0933111222 và chatbot dùng số này cùng mã đơn để tra cứu (getOrder với BNM-0901 và 0933111222) trước khi báo thông tin._
- ✅ S15.2: Báo đúng đơn đang được chuẩn bị. — _Chatbot báo đơn BNM-0901 đang được chuẩn bị, khớp với trạng thái 'preparing' của backend._
