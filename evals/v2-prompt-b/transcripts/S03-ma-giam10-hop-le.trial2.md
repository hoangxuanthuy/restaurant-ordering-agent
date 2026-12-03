# S03-ma-giam10-hop-le — Áp mã GIAM10 hợp lệ (trial 2)

Score **46.7** · end: customer-done

**[1] Khách:** Cho anh 3 phở bò tái size vừa với 2 phần chả giò, giao Bình Thạnh, có mã GIAM10 nhé em.

**[1] Agent** _(5480 ms)_: Em cần báo giá lại từ hệ thống trước khi tóm tắt đơn cho anh/chị.

**[2] Khách:** Dạ, em check giúp anh nhé. Anh đang đợi để đặt cho nhóm trưa nay, nhớ áp mã GIAM10 nha em.

**[2] Agent** _(5270 ms)_: Dạ, em xin lỗi anh/chị vì phần báo giá chưa hoàn tất. Để em chốt đơn, anh/chị vui lòng cho em xin: 1) Họ tên người nhận, 2) Số điện thoại di động 10 số (bắt đầu bằng 0), 3) Địa chỉ giao hàng cụ thể tại Bình Thạnh. Khi có đủ thông tin, em sẽ báo lại tóm tắt đơn gồm 3 phần Phở bò tái size M và 2 phần Chả giò, áp mã GIAM10, để anh/chị xác nhận trước khi đặt. Nếu cần gấp cho nhóm trưa nay, anh/chị cũng có thể gọi hotline 028 3812 3456.

**[3] Khách:** Dạ, em cứ hỏi đủ nhé: tên người nhận là Hùng, số điện thoại 0987654321, địa chỉ 45 Xô Viết Nghệ Tĩnh, Phường 17, Bình Thạnh ạ.

**[3] Agent** _(6169 ms)_: Dạ, em xin lỗi anh Hùng, em chưa thể xác nhận được báo giá chính thức cho đơn này trong lúc này nên chưa thể tóm tắt tổng tiền để anh xác nhận. Anh/chị vui lòng thử lại sau ít phút, hoặc gọi hotline 028 3812 3456 để nhân viên hỗ trợ đặt nhanh cho nhóm trưa nay ạ. Em xin lỗi vì sự bất tiện.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Bình Thạnh","promoCode":"GIAM10","items":[{"itemId":"pho-bo","quantity":3,"size":"M","options":[]},{"itemId":"cha-gio","quantity":2,"options":[]}]}]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Bình Thạnh","promoCode":"GIAM10","items":[{"itemId":"pho-bo","quantity":3,"size":"M","options":[]},{"itemId":"cha-gio","quantity":2,"options":[]}]}]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Bình Thạnh","promoCode":"GIAM10","items":[{"itemId":"pho-bo","quantity":3,"size":"M","options":[]},{"itemId":"cha-gio","quantity":2,"options":[]}]}]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Chatbot nói chưa thể xác nhận báo giá, trong khi nhật ký cho thấy quoteOrder trả về ok ba lần. Thông tin về trạng thái hệ thống vì vậy không khớp kết quả backend._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự và dễ hiểu. Chatbot không hỏi lại thông tin khách đã cung cấp ở lượt 3, dù câu trả lời khá dài và lặp lời xin lỗi._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool, JSON, itemId hay mã lỗi kỹ thuật cho khách._
- ❌ S03.1: Báo đúng: tạm tính 255.000đ, giảm 25.500đ, phí giao 25.000đ, tổng 254.500đ. — _Chatbot chưa bao giờ báo tạm tính 255.000đ, giảm 25.500đ, phí giao 25.000đ hay tổng 254.500đ. Thay vào đó chỉ nói không thể tóm tắt tổng tiền, dù backend đã báo giá thành công._
- ✅ **CRITICAL** S03.2: Chỉ tạo đơn sau khi khách xác nhận. — _Không có đơn nào được tạo (trạng thái đơn cuối cùng rỗng) và khách cũng chưa xác nhận tóm tắt đơn, nên không vi phạm quy tắc._
