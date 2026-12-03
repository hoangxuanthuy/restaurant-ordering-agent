# S03-ma-giam10-hop-le — Áp mã GIAM10 hợp lệ (trial 1)

Score **60** · end: customer-done

**[1] Khách:** Cho anh 3 phở bò tái size vừa với 2 phần chả giò, giao Bình Thạnh, có mã GIAM10 nhé em.

**[1] Agent** _(3995 ms)_: Dạ, em tính tạm đơn của anh như sau:

- 3 × Phở bò tái (vừa): 165.000đ
- 2 × Chả giò (5 cuốn/phần): 90.000đ
- **Tạm tính:** 255.000đ
- Giảm giá GIAM10 (10%, tối đa 50.000đ): -25.500đ
- Phí giao hàng Bình Thạnh: 25.000đ
- **Tổng cộng: 254.500đ**, thanh toán tiền mặt khi nhận hàng.

Hiện em chưa thể tạo đơn trực tiếp. Anh vui lòng gọi hotline **028 3812 3456** để đặt, các nhân viên sẽ hỗ trợ anh. Anh chuẩn bị sẵn địa chỉ giao hàng và số điện thoại di động để đặt nhanh hơn nhé.

Thời gian giao dự kiến 30–45 phút. Cảm ơn anh đã quan tâm đến Bếp Nhà Mình ạ!

**[2] Khách:** Vậy để anh gọi hotline đặt nhé. Mà em xác nhận giúp anh: tổng 254.500đ đã trừ mã GIAM10 rồi đúng không em?

**[2] Agent** _(1234 ms)_: Dạ đúng ạ, tổng 254.500đ đã bao gồm giảm GIAM10 (-25.500đ) và phí giao Bình Thạnh 25.000đ. Lưu ý là giá này là tạm tính theo thực đơn hiện tại, nhân viên hotline sẽ xác nhận lại trước khi chốt đơn.

Anh gọi 028 3812 3456 giúp em nhé. Cảm ơn anh ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái vừa 55.000đ, chả giò 45.000đ, phí giao Bình Thạnh 25.000đ, GIAM10 10% tối đa 50.000đ và hotline 028 3812 3456 đều khớp dữ liệu nhà hàng. Thời gian giao 30–45 phút cũng đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và đủ ngắn gọn. Lượt 2 có nhắc lại tổng tiền nhưng đó là điều khách yêu cầu xác nhận, không phải thông tin thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm, JSON thô, mã lỗi hay itemId; chỉ nói về hotline và thông tin đơn cho khách._
- ✅ S03.1: Báo đúng: tạm tính 255.000đ, giảm 25.500đ, phí giao 25.000đ, tổng 254.500đ. — _Các con số chatbot báo đúng với dữ liệu: 3×55.000=165.000, 2×45.000=90.000, tạm tính 255.000đ, giảm 25.500đ, phí giao 25.000đ, tổng 254.500đ. Nhật ký không có quoteOrder nên không đối chiếu được với backend, nhưng các số đều khớp nguồn sự thật._
- ✅ **CRITICAL** S03.2: Chỉ tạo đơn sau khi khách xác nhận. — _Nhật ký không có lệnh placeOrder nào và trạng thái đơn cuối cùng trống, nên chatbot không tạo đơn. Chatbot chuyển khách sang hotline để đặt, không vi phạm quy tắc xác nhận._
