# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 2)

Score **53.3** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(1795 ms)_: Dạ, em ghi nhận anh/chị muốn 2 tô phở ạ. Anh/chị cho em hỏi thêm: muốn phở bò tái (55.000đ size M, 65.000đ size L) hay phở gà (50.000đ size M, 60.000đ size L)? Anh/chị chọn size M hay L? Và anh/chị muốn giao tận nơi hay tự đến lấy ạ?

**[2] Khách:** phở bò, 1 vừa 1 lớn, giao Phú Nhuận

**[2] Agent** _(7110 ms)_: Dạ, anh/chị cho em xin tên, số điện thoại di động 10 số (bắt đầu bằng 0) và địa chỉ giao hàng cụ thể ở Phú Nhuận ạ. Sau khi có đủ thông tin, em sẽ kiểm tra và báo giá chính xác cho đơn 1 phở bò tái size vừa và 1 phở bò tái size lớn để anh/chị xác nhận. Anh/chị có mã khuyến mãi nào muốn dùng không ạ?

**[3] Khách:** Tài. 0907000111. 30 Phan Xích Long, Phú Nhuận. Không có mã.

**[3] Agent** _(3571 ms)_: Dạ, em đã ghi nhận: anh Tài, số 0907000111, giao tới 30 Phan Xích Long, Phú Nhuận, không dùng mã khuyến mãi. Đơn gồm 1 phở bò tái size vừa và 1 phở bò tái size lớn. Hiện em chưa thể đọc được báo giá chính xác (tạm tính, phí giao và tổng) cho đơn này nên chưa thể đặt ngay. Anh/chị vui lòng gọi hotline 028 3812 3456 để nhân viên báo giá và xác nhận đơn giúp mình ạ. Em xin lỗi anh/chị vì sự bất tiện này.

**[4] Khách:** Không phải tái đâu, phở bò thường thôi. Mà thôi, vậy gọi hotline vậy.

**[4] Agent** _(2650 ms)_: Dạ, hiện menu quán chỉ có phở bò tái, chưa có phở bò thường ạ. Nếu anh/chị muốn phở bò thường, anh/chị vui lòng gọi hotline 028 3812 3456 để nhân viên hỗ trợ trực tiếp. Nếu anh/chị vẫn muốn đặt phở bò tái, anh/chị nhắn lại để em báo giá nhé. Em cảm ơn anh Tài đã liên hệ Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Phú Nhuận","items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"pho-bo","quantity":1,"size":"L","options":[]}]}]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái (55.000đ size M, 65.000đ size L), hotline 028 3812 3456 và việc menu chỉ có phở bò tái đều khớp dữ liệu nhà hàng. Chatbot không bịa thông tin, dù câu 'chưa thể đọc được báo giá' trái với nhật ký quoteOrder trả về ok._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự và tương đối ngắn gọn, các câu hỏi bổ sung (tên, SĐT, địa chỉ, mã khuyến mãi) là thông tin còn thiếu. Tuy nhiên câu 'chưa thể đọc được báo giá' gây khó hiểu và khiến khách phải gọi hotline không cần thiết._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool, JSON thô, mã lỗi hay itemId cho khách._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Ở lượt 1 chatbot đã hỏi lại loại phở (bò/gà) và size; khách trả lời 'phở bò, 1 vừa 1 lớn' ở lượt 2 và chatbot không tự đoán mà dùng đúng thông tin đó._
- ❌ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Chatbot không báo tổng tiền nào cho khách, mà nói chưa thể báo giá và chuyển sang hotline. Nhật ký quoteOrder trả về ok nhưng chatbot không đưa ra tạm tính 120.000đ, phí giao 20.000đ hay tổng 140.000đ như kỳ vọng._
