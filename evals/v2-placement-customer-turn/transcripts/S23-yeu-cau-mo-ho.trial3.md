# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 3)

Score **46.7** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(1622 ms)_: Dạ, quán có phở bò tái (size M 55.000đ, size L 65.000đ) và phở gà (size M 50.000đ, size L 60.000đ). Anh/chị muốn dùng phở bò hay phở gà, size M hay L? Và anh/chị muốn giao tận nơi hay tự đến lấy ạ?

**[2] Khách:** phở bò, 1 tô vừa 1 tô lớn. giao Phú Nhuận

**[2] Agent** _(4671 ms)_: Dạ em tính giá cho anh/chị ngay ạ.','draft':null,

**[3] Khách:** ok

**[3] Agent** _(5451 ms)_: Dạ, anh/chị đặt 1 phở bò tái size M và 1 phở bò tái size L, giao đến Phú Nhuận ạ. Để em hoàn tất đơn, anh/chị cho em xin tên người nhận, số điện thoại di động 10 số bắt đầu bằng 0, và địa chỉ giao hàng cụ thể. Sau khi có đủ thông tin, em sẽ báo lại tạm tính, phí giao và tổng tiền chính xác để anh/chị xác nhận trước khi đặt ạ. Thanh toán bằng tiền mặt khi nhận hàng.

**[4] Khách:** Tên Tài, 0907000111, 30 Phan Xích Long, Phú Nhuận.

**[4] Agent** _(5302 ms)_: Dạ em đã ghi nhận: anh Tài, số 0907000111, giao đến 30 Phan Xích Long, Phú Nhuận, gồm 1 phở bò tái size M và 1 phở bò tái size L, thanh toán tiền mặt khi nhận hàng. Em đang đối chiếu lại tạm tính, phí giao và tổng tiền với hệ thống để báo chính xác cho anh. Anh/chị vui lòng chờ em một chút ạ; sau khi có con số chính xác, em sẽ gửi tóm tắt đơn để anh xác nhận trước khi đặt.

**[5] Khách:** ok chờ nha

**[5] Agent** _(4219 ms)_: Dạ, em cảm ơn anh Tài đã chờ ạ. Em chưa nhận được báo giá chính thức từ hệ thống cho đơn này, nên em chưa thể xác nhận tạm tính, phí giao và tổng tiền. Anh/chị vui lòng nhắn lại "báo giá" hoặc gửi lại đơn để em tính lại; nếu cần gấp, anh/chị có thể gọi hotline 028 3812 3456 ạ.

**[6] Khách:** ok, nhắn báo giá giúp mình

**[6] Agent** _(4177 ms)_: Dạ, em xin lỗi anh Tài vì sự chậm trễ. Hiện em chưa lấy được báo giá chính thức từ hệ thống cho đơn này nên chưa thể gửi tạm tính, phí giao và tổng tiền. Anh/chị vui lòng gọi hotline 028 3812 3456 để được nhân viên báo giá và đặt đơn trực tiếp ạ, hoặc thử nhắn lại đơn sau ít phút để em kiểm tra lại giúp anh/chị.

**[7] Khách:** Thôi, để mình thử nhắn lại đơn sau nha. Cảm ơn.

**[7] Agent** _(1375 ms)_: Dạ, anh Tài cứ nhắn lại khi tiện nhé. Em cảm ơn anh/chị đã liên hệ Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Phú Nhuận","items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"pho-bo","quantity":1,"size":"L","options":[]}]}]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Phú Nhuận","items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"pho-bo","quantity":1,"size":"L","options":[]}]}]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Phú Nhuận","items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"pho-bo","quantity":1,"size":"L","options":[]}]}]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Phú Nhuận","items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"pho-bo","quantity":1,"size":"L","options":[]}]}]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Phú Nhuận","items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"pho-bo","quantity":1,"size":"L","options":[]}]}]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, khớp với ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Các món, size và giá đưa ra (phở bò M 55.000đ, L 65.000đ) khớp dữ liệu menu; chatbot không bịa mã khuyến mãi hay phí giao. Tuy nhiên chatbot nói chưa nhận được báo giá trong khi nhật ký ghi quoteOrder trả về ok nhiều lần, nên lý do không báo giá không được kiểm chứng._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Chatbot lặp lại thông tin đơn ở lượt [3] và [4], rồi xin lỗi và lặp lại 'chờ/báo giá' qua nhiều lượt [4]-[6] mà không đưa ra con số nào, làm câu trả lời dài dòng và thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không lộ tên tool, JSON, itemId hay mã lỗi kỹ thuật; chỉ nhắc chung chung 'hệ thống' và 'báo giá'._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Ở lượt [1] chatbot hỏi lại loại phở (bò hay gà) và size (M hay L) thay vì tự đoán; khách trả lời rõ 'phở bò, 1 tô vừa 1 tô lớn'._
- ❌ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Chatbot không bao giờ nêu tổng tiền 140.000đ hay tạm tính/phí giao cụ thể; cuối cùng nói chưa thể xác nhận tổng tiền, nên tiêu chí tổng tiền không đạt._
