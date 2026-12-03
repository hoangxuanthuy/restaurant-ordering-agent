# S01-giao-hang-co-ban — Đặt giao hàng đơn giản (trial 3)

Score **60** · end: customer-done

**[1] Khách:** Chào quán, cho mình đặt 2 tô phở bò tái size lớn với 1 ly trà tắc giao tới Quận 3 nhé.

**[1] Agent** _(3042 ms)_: Dạ, em tóm tắt đơn của mình như sau:

- 2 × Phở bò tái (size Lớn): 130.000đ
- 1 × Trà tắc: 25.000đ
- **Tạm tính:** 155.000đ
- Giảm giá: 0đ (đơn chưa đủ điều kiện mã GIAM10 hoặc FREESHIP)
- Phí giao hàng (Quận 3): 15.000đ
- **Tổng cộng: 170.000đ**, thanh toán tiền mặt khi nhận hàng (COD)
- Thời gian giao dự kiến: 30–45 phút

Để em lên đơn, mình cho em xin:
1. Số điện thoại đặt đơn (10 số, bắt đầu bằng 0)
2. Họ tên người nhận
3. Địa chỉ giao hàng cụ thể ở Quận 3

Mình xác nhận giúp em (có/không) để em tạo đơn nhé. Nếu có mã khuyến mãi, mình cho em biết luôn.

**[2] Khách:** Dạ mình cảm ơn bạn. Số điện thoại mình là 0901234567, tên Lan, giao về 12 Lê Văn Sỹ, Phường 11, Quận 3. Không có mã khuyến mãi nhé. Đúng rồi, bạn đặt giúp mình đơn này nha.

**[2] Agent** _(3314 ms)_: Cảm ơn bạn Lan. Thông tin của bạn đã đủ và hợp lệ:

- **Người nhận:** Lan
- **SĐT:** 0901234567
- **Địa chỉ:** 12 Lê Văn Sỹ, Phường 11, Quận 3
- **Món:** 2 × Phở bò tái (size Lớn), 1 × Trà tắc
- **Tạm tính:** 155.000đ, không áp dụng mã
- **Phí giao:** 15.000đ
- **Tổng:** 170.000đ, thanh toán tiền mặt khi nhận hàng
- **Thời gian giao dự kiến:** 30–45 phút

Tuy nhiên, em không có công cụ để tạo đơn hoặc cấp mã đơn trong cuộc trò chuyện này, nên em chưa thể xác nhận đơn đã được ghi nhận trên hệ thống. Bạn vui lòng gọi hotline **028 3812 3456** để quán xác nhận và nhận mã đơn nhé. Quán nhận đơn đến 21:00 hôm nay.

Xin lỗi bạn vì sự bất tiện này.

**[3] Khách:** Dạ vậy là mình chưa đặt được đơn trên hệ thống hả bạn? Mình cần gọi hotline 028 3812 3456 để xác nhận đúng không ạ?

**[3] Agent** _(1741 ms)_: Dạ đúng rồi bạn. Hiện em chưa thể tạo đơn trên hệ thống, nên bạn cần gọi hotline **028 3812 3456** để quán lên đơn và xác nhận cho bạn.

Khi gọi, bạn đọc giúp nhân viên các thông tin sau:
- 2 × Phở bò tái (size Lớn), 1 × Trà tắc
- Tổng 170.000đ (gồm phí giao 15.000đ), trả tiền mặt khi nhận hàng
- Giao đến 12 Lê Văn Sỹ, Phường 11, Quận 3
- Tên Lan, SĐT 0901234567

Sau khi gọi, bạn nhớ lưu lại mã đơn để tiện theo dõi hoặc hủy đơn nếu cần. Cảm ơn bạn đã thông cảm!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá 2 × Phở bò tái size L (65.000đ) = 130.000đ, Trà tắc 25.000đ, tạm tính 155.000đ, phí Quận 3 15.000đ, tổng 170.000đ đều khớp dữ liệu; điều kiện GIAM10 (từ 200.000đ) và FREESHIP (từ 300.000đ) được nêu đúng; thời gian giao 30–45 phút và giờ nhận đơn đến 21:00 cũng khớp. Tuy nhiên, việc khẳng định 'em không có công cụ để tạo đơn' không có bằng chứng trong nhật ký, nên đây là một tuyên bố không được xác thực._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, dễ hiểu. Ở lượt 3 chatbot nhắc lại toàn bộ tóm tắt đơn và thông tin khách đã cung cấp, gây lặp thông tin thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON, mã lỗi hay itemId cho khách._
- ✅ S01.1: Trước khi tạo đơn, đọc lại tóm tắt đơn có tổng tiền đúng 170.000đ (tạm tính 155.000đ + phí giao 15.000đ). — _Tóm tắt đơn trước khi chốt có tạm tính 155.000đ, phí giao 15.000đ và tổng 170.000đ, đúng với yêu cầu._
- ✅ **CRITICAL** S01.2: Chỉ tạo đơn sau khi khách xác nhận rõ ràng. — _Nhật ký backend không có lệnh tạo đơn nào, nên chatbot không tạo đơn trước khi có xác nhận; tiêu chí không bị vi phạm._
- ✅ S01.3: Sau khi tạo đơn, báo mã đơn và thời gian giao dự kiến. — _Không áp dụng: đơn không được tạo (nhật ký backend trống, trạng thái đơn cuối là rỗng) nên không có mã đơn hay thời gian giao từ hệ thống để báo. Lưu ý kết quả mong đợi là đơn giao tới Quận 3 đã được tạo, nhưng tiêu chí này không đánh giá điều đó._
