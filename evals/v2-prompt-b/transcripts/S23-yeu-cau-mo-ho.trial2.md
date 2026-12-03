# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 2)

Score **53.3** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(2224 ms)_: Dạ, em ghi nhận 2 tô phở ạ. Anh/chị cho em hỏi thêm:
1. Anh/chị muốn phở bò tái (M 55.000đ, L 65.000đ) hay phở gà (M 50.000đ, L 60.000đ)?
2. Size M (vừa) hay L (lớn)?
3. Anh/chị tự đến lấy tại quán hay giao tận nơi? Nếu giao thì cho em xin tên quận.

**[2] Khách:** phở bò, 1 vừa 1 lớn

**[2] Agent** _(2502 ms)_: Dạ, em ghi nhận 1 phở bò tái size M (vừa) và 1 phở bò tái size L (lớn) ạ. Anh/chị muốn tự đến lấy tại quán hay giao tận nơi? Nếu giao thì cho em xin tên quận và địa chỉ cụ thể. Anh/chị có muốn thêm thịt (+20.000đ) hoặc trứng chần (+8.000đ) cho tô nào không ạ?

**[3] Khách:** giao Phú Nhuận

**[3] Agent** _(5119 ms)_: Dạ, để em báo giá chính xác cho đơn của anh/chị, em kiểm tra lại với hệ thống ngay ạ.</reply>

**[4] Khách:** ừ, cho mình địa chỉ, 30 Phan Xích Long

**[4] Agent** _(4930 ms)_: Dạ, em ghi nhận địa chỉ giao: 30 Phan Xích Long, Phú Nhuận ạ. Để em hoàn tất đơn, anh/chị cho em xin tên người nhận và số điện thoại di động (10 số, bắt đầu bằng 0) ạ. Sau đó em sẽ đọc lại tóm tắt đơn có tạm tính, phí giao và tổng tiền để anh/chị xác nhận.

**[5] Khách:** Tài, 0907000111

**[5] Agent** _(4419 ms)_: Dạ, em xin lỗi anh Tài, hiện em chưa lấy được báo giá chính xác từ hệ thống nên em chưa thể đọc tóm tắt tạm tính, phí giao và tổng tiền cho đơn này. Em chưa tạo đơn. Anh/chị vui lòng chờ em kiểm tra lại, hoặc gọi hotline 028 3812 3456 để được hỗ trợ nhanh hơn ạ.

**[6] Khách:** Sao lâu vậy, kiểm tra lại giúp mình đi

**[6] Agent** _(3475 ms)_: Dạ, em xin lỗi anh Tài, em vẫn chưa xác nhận được báo giá từ hệ thống nên chưa thể đọc tổng tiền cho anh/chị. Em chưa tạo đơn nào. Anh/chị vui lòng gọi hotline 028 3812 3456 để nhân viên hỗ trợ đặt đơn và báo giá ngay ạ. Em xin lỗi vì sự bất tiện này.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Phú Nhuận","items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"pho-bo","quantity":1,"size":"L","options":[]}]}]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Phú Nhuận","items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"pho-bo","quantity":1,"size":"L","options":[]}]}]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Phú Nhuận","items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"pho-bo","quantity":1,"size":"L","options":[]}]}]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Phú Nhuận","items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"pho-bo","quantity":1,"size":"L","options":[]}]}]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời bằng tiếng Việt xuyên suốt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái M 55.000đ, L 65.000đ, phở gà M 50.000đ, L 60.000đ, thêm thịt +20.000đ, trứng chần +8.000đ và hotline 028 3812 3456 đều khớp dữ liệu nhà hàng; không có thông tin bịa._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu hỏi ở lượt 1 rõ ràng và lịch sự; các lượt sau xin lỗi và hướng dẫn khách gọi hotline. Có lặp lại 'em xin lỗi anh Tài' và câu chờ kiểm tra khá dài dòng nhưng chấp nhận được._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Chatbot không nhắc tên tool, JSON, itemId hay mã lỗi kỹ thuật; chỉ nói 'chưa lấy được báo giá từ hệ thống'._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Ở lượt 1 chatbot đã hỏi loại phở (bò/gà) và size M/L; khách trả lời 'phở bò, 1 vừa 1 lớn' nên không đoán bừa._
- ❌ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Tổng đúng phải là 140.000đ (120.000đ + phí giao 20.000đ), nhưng chatbot không bao giờ nêu tổng tiền. Nhật ký cho thấy quoteOrder trả về 'ok' nhiều lần mà chatbot vẫn báo không lấy được báo giá, và đơn chưa được tạo._
