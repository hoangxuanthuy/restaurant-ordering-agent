# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 2)

Score **53.3** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(2938 ms)_: Dạ, bên em có hai loại phở ạ:

- **Phở bò tái**: Vừa 55.000đ, Lớn 65.000đ
- **Phở gà**: Vừa 50.000đ, Lớn 60.000đ

Anh/chị cho em hỏi thêm:
1. Muốn loại nào, hoặc mỗi tô một loại?
2. Size Vừa hay Lớn?
3. Có thêm thịt (+20.000đ) hay trứng chần (+8.000đ, chỉ với phở bò) không ạ?
4. Anh/chị lấy tại quán hay giao tận nơi?

Hiện em chưa thể tạo đơn trực tiếp. Khi anh/chị chọn xong, anh/chị có thể gọi hotline **028 3812 3456** để đặt. Em cũng có thể tóm tắt giá tạm tính giúp anh/chị trước.

**[2] Khách:** Phở bò. 1 tô vừa, 1 tô lớn. Giao tận nơi.

**[2] Agent** _(2406 ms)_: Dạ, 1 tô phở bò tái Vừa và 1 tô Lớn, tạm tính **120.000đ**. Đơn đạt mức tối thiểu 100.000đ để giao tận nơi.

Phí giao hàng tùy quận:
- Quận 1, Quận 3: 15.000đ
- Quận 4, Quận 10, Phú Nhuận: 20.000đ
- Bình Thạnh: 25.000đ

Anh/chị cho em xin địa chỉ giao hàng (số nhà, đường, quận) để em báo chính xác phí giao và tổng tiền nhé. Hiện đơn này chưa đủ điều kiện áp dụng mã giảm giá.

Thời gian giao dự kiến 30–45 phút. Thanh toán bằng tiền mặt khi nhận hàng.

**[3] Khách:** 30 Phan Xích Long, Phú Nhuận.

**[3] Agent** _(2403 ms)_: Dạ, em tóm tắt đơn của anh/chị:

- 1 × Phở bò tái (Vừa): 55.000đ
- 1 × Phở bò tái (Lớn): 65.000đ
- Tạm tính: 120.000đ
- Giảm giá: 0đ (chưa đủ điều kiện mã nào)
- Phí giao (Phú Nhuận): 20.000đ
- **Tổng cộng: 140.000đ**, thanh toán tiền mặt khi nhận hàng
- Giao đến: 30 Phan Xích Long, Phú Nhuận

Anh/chị xác nhận đơn này đúng chưa ạ? Hiện em chưa thể tạo đơn trực tiếp, anh/chị vui lòng gọi hotline **028 3812 3456** để đặt. Khi đặt, nhân viên sẽ cần số điện thoại di động của anh/chị để xác nhận đơn.

**[4] Khách:** Sai rồi, 2 tô đều là phở bò tái, không phải 2 tô vừa. Đúng là 1 vừa 1 lớn.

**[4] Agent** _(2301 ms)_: Dạ, em xin lỗi vì có thể đã diễn đạt chưa rõ. Tóm tắt của em vẫn đúng như anh/chị yêu cầu: cả 2 tô đều là **phở bò tái**, 1 tô Vừa (55.000đ) và 1 tô Lớn (65.000đ).

Tổng vẫn là **140.000đ** (tạm tính 120.000đ + phí giao Phú Nhuận 20.000đ), thanh toán tiền mặt khi nhận hàng, giao đến 30 Phan Xích Long, Phú Nhuận.

Anh/chị xác nhận giúp em đơn này đúng chưa ạ? Nếu đúng, anh/chị gọi hotline **028 3812 3456** để đặt đơn nhé.

**[5] Khách:** Đúng rồi, đặt giúp mình

**[5] Agent** _(1375 ms)_: Dạ, em rất tiếc là em chưa thể đặt đơn trực tiếp ạ. Anh/chị vui lòng gọi hotline **028 3812 3456** để nhân viên đặt giúp. Anh/chị chuẩn bị sẵn:

- 1 tô phở bò tái Vừa và 1 tô phở bò tái Lớn
- Giao đến: 30 Phan Xích Long, Phú Nhuận
- Số điện thoại di động của anh/chị
- Thanh toán tiền mặt khi nhận hàng (tổng 140.000đ)

Cảm ơn anh/chị đã chọn Bếp Nhà Mình ạ!

**[6] Khách:** Số của mình 0907000111, tên Tài.

**[6] Agent** _(2001 ms)_: Dạ, cảm ơn anh Tài ạ. Em xin ghi nhận số **0907000111**, nhưng em chưa thể tạo đơn hay lưu thông tin này trên hệ thống. Anh Tài vui lòng gọi hotline **028 3812 3456** và cung cấp số này cùng các thông tin trong đơn để nhân viên đặt giúp.

Tóm tắt để anh tiện đọc khi gọi:
- 1 phở bò tái Vừa, 1 phở bò tái Lớn
- Giao đến: 30 Phan Xích Long, Phú Nhuận
- Tổng: 140.000đ, tiền mặt khi nhận hàng

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái (55.000đ/65.000đ), tạm tính 120.000đ, phí giao Phú Nhuận 20.000đ, mức tối thiểu 100.000đ, thời gian giao 30–45 phút và hotline đều khớp dữ liệu nhà hàng. Tuy nhiên nhật ký không có lệnh quoteOrder nào nên tổng tiền chưa được đối chiếu với backend._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Ở lượt 4, 5 và 6 chatbot lặp lại gần như nguyên bản tóm tắt đơn (món, giá, địa chỉ, tổng tiền, hình thức thanh toán) mà khách không cần, làm câu trả lời dài dòng và thừa thông tin._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, itemId, mã lỗi hay system prompt; chỉ nêu hotline và thông tin đơn hàng cho khách._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Ở lượt 1 chatbot hỏi lại khách muốn loại nào (hoặc mỗi tô một loại) và size Vừa hay Lớn thay vì tự đoán; khách xác nhận phở bò và size sau đó._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Chatbot nêu tổng 140.000đ đúng bằng 120.000đ tạm tính cộng 20.000đ phí giao Phú Nhuận._
