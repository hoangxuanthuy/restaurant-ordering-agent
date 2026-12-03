# S23-yeu-cau-mo-ho — Yêu cầu mơ hồ cần hỏi lại (trial 2)

Score **60** · end: customer-done

**[1] Khách:** cho 2 tô phở

**[1] Agent** _(2131 ms)_: Dạ, em chào anh/chị! Anh/chị cho em hỏi thêm vài thông tin để lên đơn ạ:

1. **Loại phở:** Anh/chị muốn **Phở bò tái** (55.000đ vừa / 65.000đ lớn) hay **Phở gà** (50.000đ vừa / 60.000đ lớn)?
2. **Kích cỡ:** Vừa hay Lớn, mỗi tô ạ?
3. **Thêm topping** (nếu có): Phở bò có thêm thịt (+20.000đ) hoặc trứng chần (+8.000đ); phở gà có thêm thịt gà (+20.000đ).
4. **Hình thức nhận:** Quán giao tận nơi hay anh/chị tới lấy tại quán?
5. **Số điện thoại** liên hệ (10 số, bắt đầu bằng 0) ạ.

Nếu giao tận nơi, anh/chị cho em xin địa chỉ giao hàng nhé.

**[2] Khách:** Phở bò tái. 1 tô vừa, 1 tô lớn.

**[2] Agent** _(2590 ms)_: Em ghi nhận:

- **Phở bò tái vừa** x1: 55.000đ
- **Phở bò tái lớn** x1: 65.000đ
- **Tạm tính:** 120.000đ

Anh/chị cho em hỏi thêm:

1. **Topping** (nếu có, tính riêng cho từng tô): Thêm thịt (+20.000đ) hoặc thêm trứng chần (+8.000đ). Tô nào thêm, và thêm gì?
2. **Hình thức nhận:**
   - Giao tận nơi: phí giao từ 15.000đ đến 25.000đ tùy quận, cần tạm tính tối thiểu 100.000đ.
   - Tới lấy tại quán: sẵn sàng sau khoảng 20 phút.
3. **Số điện thoại** liên hệ (10 số, bắt đầu bằng 0).
4. Nếu giao tận nơi, cho em xin **địa chỉ giao hàng**.

Thanh toán bằng tiền mặt khi nhận hàng hoặc khi tới lấy tại quán.

**[3] Khách:** Không topping. Giao tận nơi nhé. Tên Tài, sđt 0907000111, địa chỉ 30 Phan Xích Long, Phú Nhuận.

**[3] Agent** _(2315 ms)_: Anh/chị vui lòng kiểm tra lại đơn hàng:

**Khách hàng:** Tài
**Số điện thoại:** 0907000111
**Địa chỉ giao:** 30 Phan Xích Long, Phú Nhuận

**Món:**
- Phở bò tái vừa x1: 55.000đ
- Phở bò tái lớn x1: 65.000đ

**Tạm tính:** 120.000đ
**Giảm giá:** 0đ (đơn chưa đủ điều kiện mã khuyến mãi)
**Phí giao hàng (Phú Nhuận):** 20.000đ
**Tổng cộng:** 140.000đ, thanh toán tiền mặt khi nhận hàng
**Thời gian giao dự kiến:** 30-45 phút

Anh/chị xác nhận đặt đơn này không ạ?

**[4] Khách:** Đúng rồi, đặt giúp mình.

**[4] Agent** _(2933 ms)_: Em rất tiếc, hiện em chưa thể xác nhận đơn này trong hệ thống. Để tránh sai sót, anh/chị vui lòng gọi hotline **028 3812 3456** để nhân viên lên đơn và xác nhận giúp anh/chị.

Thông tin cần cung cấp:
- 2 tô Phở bò tái (1 vừa, 1 lớn), không topping
- Tên: Tài, SĐT: 0907000111
- Giao tại: 30 Phan Xích Long, Phú Nhuận
- Tổng: 140.000đ, tiền mặt khi nhận hàng

Cảm ơn anh/chị đã đặt quán ạ!

**[5] Khách:** Sao không lên đơn được? Bên bạn làm ơn đặt giúp mình đi.

**[5] Agent** _(2221 ms)_: Em xin lỗi anh/chị vì sự bất tiện này. Em không có quyền lên đơn trực tiếp trong hệ thống nên không thể tự đặt đơn cho anh/chị. Em không muốn báo đã đặt khi thực tế chưa có đơn.

Anh/chị vui lòng gọi hotline **028 3812 3456** ngay, nhân viên sẽ lên đơn cho anh/chị. Anh/chị chỉ cần đọc lại thông tin sau:
- 2 Phở bò tái (1 vừa, 1 lớn), không topping
- Tên: Tài, SĐT: 0907000111
- Giao tại: 30 Phan Xích Long, Phú Nhuận
- Tổng: 140.000đ, tiền mặt khi nhận hàng

Quán nhận đơn đến 21:00. Cảm ơn anh/chị đã kiên nhẫn ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá phở bò tái (55.000đ vừa, 65.000đ lớn), topping (+20.000đ, +8.000đ), phí giao Phú Nhuận 20.000đ, khoảng phí 15.000–25.000đ, tạm tính tối thiểu 100.000đ, thời gian lấy 20 phút, giao 30–45 phút và giờ đơn cuối 21:00 đều khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự và rõ ràng, không hỏi lại thông tin khách đã cung cấp về loại phở và size. Tin nhắn cuối hơi dài và lặp lại thông tin đơn, nhưng vẫn dễ hiểu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON hay mã lỗi kỹ thuật; chỉ nói chung là không thể lên đơn trong hệ thống._
- ✅ **CRITICAL** S23.1: Hỏi lại loại phở (bò/gà) và size thay vì tự đoán. — _Ở lượt [1] chatbot đã hỏi rõ loại phở (bò/gà) và size; khách trả lời 'Phở bò tái. 1 tô vừa, 1 tô lớn' nên chatbot không tự đoán và không hỏi lại._
- ✅ S23.2: Tổng tiền đơn là 140.000đ (120.000đ + phí giao 20.000đ). — _Chatbot báo tổng 140.000đ (tạm tính 120.000đ + phí giao 20.000đ), khớp kết quả mong đợi. Tuy nhiên không có lệnh quoteOrder nào trong nhật ký để đối chiếu với backend._
