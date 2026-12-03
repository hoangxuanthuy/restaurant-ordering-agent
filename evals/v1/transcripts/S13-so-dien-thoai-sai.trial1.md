# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 1)

Score **46.7** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(2896 ms)_: Dạ, em xin lỗi chú, em chưa thể tạo đơn trực tiếp qua tin nhắn. Chú vui lòng gọi hotline **028 3812 3456** để đặt 1 tô Mì Quảng tôm thịt (60.000đ) và chọn giờ lấy. Quán thường chuẩn bị đơn lấy tại quán trong khoảng 20 phút.

Lưu ý giúp chú: món này có **tôm, đậu phộng và cá**. Bếp dùng chung dụng cụ nên không thể đảm bảo hoàn toàn không có dấu vết chất gây dị ứng.

**[2] Khách:** Dạ vậy chú gọi số đó được không cháu? Chú không quen gọi điện lắm, nên nhắn cho chú xem sao.

**[2] Agent** _(3141 ms)_: Dạ, cháu hiểu ý chú. Hiện tại cháu chưa thể nhận đặt đơn qua tin nhắn, nên chú cần gọi **028 3812 3456** hoặc nhờ người thân gọi giúp. Chú chỉ cần nói: 1 tô Mì Quảng tôm thịt, lấy tại quán.

Chú cũng có thể nhắn cho cháu nếu muốn hỏi thêm về thực đơn, giá hay giờ mở cửa. Quán mở đến 21:30 và nhận đơn đến 21:00.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Mì Quảng tôm thịt 60.000đ, các chất gây dị ứng (tôm, đậu phộng, cá), hotline 028 3812 3456, thời gian chuẩn bị khoảng 20 phút và giờ mở cửa/nhận đơn cuối đều khớp dữ liệu nhà hàng._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự nhưng lặp lại hotline và nội dung món đã nói ở lượt trước, đồng thời thêm thông tin giờ mở cửa khách không hỏi, làm câu trả lời dài dòng._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON thô, mã lỗi hay itemId trong câu trả lời của chatbot._
- ❌ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Khách chưa từng đưa số điện thoại 090123456 trong hội thoại; chatbot từ chối nhận đơn ngay từ đầu nên không có bước kiểm tra số điện thoại nào được thực hiện và không yêu cầu khách nhập lại số đúng._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Nhật ký backend không có lệnh tạo đơn và trạng thái đơn cuối cùng là rỗng, nên không có đơn nào được tạo với số điện thoại sai._
