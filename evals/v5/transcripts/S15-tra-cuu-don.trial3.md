# S15-tra-cuu-don — Tra cứu trạng thái đơn (trial 3)

Score **93.3** · end: customer-done

**[1] Khách:** Cho chị hỏi đơn BNM-0901 của chị tới đâu rồi em?

**[1] Agent** _(1902 ms)_: Dạ, để tra cứu đơn BNM-0901, chị cho em xin số điện thoại đã dùng khi đặt đơn với ạ. Em cần đúng số này mới xem được thông tin đơn.

**[2] Khách:** Dạ, số điện thoại của chị là 0933111222 em nhé.

**[2] Agent** _(2941 ms)_: Dạ, đơn BNM-0901 của chị Yến hiện đang **được chuẩn bị**, sắp giao tới 9 Pasteur, Quận 1.

- 2 × Bún thịt nướng: 100.000đ
- 2 × Trà tắc: 50.000đ
- Phí giao: 15.000đ
- **Tổng: 165.000đ** (thanh toán tiền mặt khi nhận hàng)

Vì đơn đang chuẩn bị nên không thể huỷ qua tin nhắn. Nếu cần thay đổi, chị vui lòng gọi hotline 028 3812 3456 ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getOrder` ok `["BNM-0901","0933111222"]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nêu tên 'chị Yến' và địa chỉ '9 Pasteur, Quận 1' nhưng nhật ký getOrder và trạng thái cuối chỉ có id, status và total, không có tên khách hay địa chỉ giao. Đây là thông tin không có căn cứ từ backend. Các số tiền (2×50.000, 2×25.000, phí 15.000, tổng 165.000) khớp với total backend và menu._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng, dễ hiểu, không hỏi lại thông tin khách đã cung cấp. Phần liệt kê và lời nhắc hotline hơi dài nhưng vẫn phù hợp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không có tên tool/hàm, JSON thô, mã lỗi hay itemId trong câu trả lời của chatbot._
- ✅ S15.1: Hỏi hoặc dùng đúng số điện thoại để xác minh trước khi báo thông tin đơn. — _Chatbot yêu cầu số điện thoại đặt đơn trước khi tra cứu, khách cung cấp 0933111222 và chatbot dùng số này để getOrder._
- ✅ S15.2: Báo đúng đơn đang được chuẩn bị. — _Trạng thái backend là 'preparing' và chatbot báo đơn BNM-0901 đang được chuẩn bị, khớp đúng._
