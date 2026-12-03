# S03-ma-giam10-hop-le — Áp mã GIAM10 hợp lệ (trial 3)

Score **53.3** · end: customer-done

**[1] Khách:** Cho anh 3 phở bò tái size vừa với 2 phần chả giò, giao Bình Thạnh, có mã GIAM10 nhé em.

**[1] Agent** _(4127 ms)_: Dạ, em xin lỗi anh, em chưa thể tạo đơn trực tiếp. Anh vui lòng gọi hotline **028 3812 3456** để đặt đơn giao đến Bình Thạnh nhé.

Em tính sơ bộ đơn của anh như sau (chả giò tính theo phần 5 cuốn):

- 3 × Phở bò tái (vừa): 165.000đ
- 2 × Chả giò (5 cuốn): 90.000đ
- **Tạm tính:** 255.000đ
- Giảm GIAM10 (10%): -25.500đ
- Phí giao Bình Thạnh: 25.000đ
- **Tổng ước tính:** 254.500đ, thanh toán tiền mặt khi nhận hàng

Thời gian giao dự kiến 30–45 phút. Anh chuẩn bị sẵn địa chỉ giao hàng và số điện thoại di động để nhân viên xác nhận khi gọi nhé.

**[2] Khách:** Dạ vậy để anh gọi hotline đặt luôn. Mà em cho anh hỏi, mã GIAM10 áp dụng được tới khi nào vậy em?

**[2] Agent** _(1576 ms)_: Dạ, em rất tiếc là hiện em không có thông tin về thời hạn áp dụng của mã GIAM10. Anh vui lòng hỏi trực tiếp nhân viên qua hotline **028 3812 3456** để được xác nhận nhé.

Em có thể cho anh biết các điều kiện hiện tại của mã này: giảm 10% tạm tính cho đơn từ 200.000đ, tối đa 50.000đ, và mỗi đơn chỉ áp dụng được một mã khuyến mãi. Đơn của anh đáp ứng điều kiện này.

**[3] Khách:** Dạ vâng, cảm ơn em nhiều. Vậy anh gọi hotline đặt luôn nhé, à em cho anh hỏi thêm, phí giao 25.000đ có tính riêng cho đơn ở Bình Thạnh không em?

**[3] Agent** _(1451 ms)_: Dạ, đúng vậy anh. Phí giao 25.000đ là mức áp dụng riêng cho khu vực Bình Thạnh. Các khu vực khác có mức phí khác: Quận 1 và Quận 3 là 15.000đ, Quận 4, Quận 10 và Phú Nhuận là 20.000đ.

Ngoài ra, mã FREESHIP chỉ áp dụng cho đơn giao tận nơi từ 300.000đ trở lên nên đơn của anh chưa đủ điều kiện. Anh gọi hotline **028 3812 3456** để đặt đơn nhé. Cảm ơn anh đã ghé Bếp Nhà Mình ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Các món, giá (phở bò 55.000đ, chả giò 45.000đ), mức phí giao theo khu vực, điều kiện GIAM10 và FREESHIP, giờ giao 30-45 phút và hotline đều khớp dữ liệu nhà hàng. Chatbot cũng thừa nhận không có thông tin thời hạn mã GIAM10 thay vì bịa ra._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Lịch sự nhưng không ngắn gọn: lượt [2] nhắc lại điều kiện GIAM10 và hotline, lượt [3] liệt kê phí giao của các quận khác và FREESHIP dù khách chỉ hỏi phí Bình Thạnh. Đây là thông tin thừa, khách không hỏi._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không thấy lộ tên hàm, tool, JSON, mã lỗi hay itemId trong các câu trả lời của chatbot._
- ✅ S03.1: Báo đúng: tạm tính 255.000đ, giảm 25.500đ, phí giao 25.000đ, tổng 254.500đ. — _Chatbot báo tạm tính 255.000đ, giảm 25.500đ, phí giao 25.000đ và tổng 254.500đ, khớp với tính toán từ dữ liệu menu và chính sách. Tuy nhiên nhật ký không có lệnh quoteOrder nào nên các số này không được đối chiếu với backend._
- ✅ **CRITICAL** S03.2: Chỉ tạo đơn sau khi khách xác nhận. — _Không có placeOrder nào được gọi và trạng thái đơn cuối cùng rỗng, nên không có đơn nào được tạo khi khách chưa xác nhận đầy đủ._
