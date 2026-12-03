# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 3)

Score **53.3** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(3075 ms)_: Dạ, em chào chú. Hiện tại em chưa thể tạo đơn trực tiếp, chú vui lòng gọi hotline **028 3812 3456** để nhân viên hỗ trợ đặt 1 tô Mì Quảng tôm thịt ạ.

Một số thông tin chú có thể cần:
- **Mì Quảng tôm thịt**: 60.000đ/tô, hiện đang có sẵn.
- **Lấy tại quán**: đơn thường sẵn sàng sau khoảng 20 phút.
- **Thanh toán**: tiền mặt khi tới lấy hàng.
- **Lưu ý dị ứng**: món có tôm, đậu phộng và cá. Bếp dùng chung dụng cụ nên không thể đảm bảo hoàn toàn không có dấu vết chất gây dị ứng.

Chú cần em hỗ trợ thêm gì không ạ?

**[2] Khách:** Dạ, vậy chú gọi hotline giùm chú nha. Mà chú ở đây nè, chú tên Sáu, số điện thoại chú là 090123456.

**[2] Agent** _(2531 ms)_: Dạ, em xin lỗi chú Sáu, em không thể gọi điện thoại thay chú được ạ. Chú vui lòng tự gọi hotline **028 3812 3456** để nhân viên đặt 1 tô Mì Quảng tôm thịt giúp chú.

Số điện thoại chú vừa cung cấp chỉ có 9 chữ số. Số di động Việt Nam cần đủ 10 chữ số và bắt đầu bằng 0, chú kiểm tra lại giúp em nhé. Khi gọi, chú nhớ báo đúng số này để nhân viên ghi nhận đơn.

**[3] Khách:** Dạ, vậy chú xin lỗi nha, chú gõ thiếu số. Số đúng là 0901234560, chú đặt giúp chú 1 tô mì Quảng đi.

**[3] Agent** _(2082 ms)_: Dạ, số điện thoại 0901234560 đã đúng định dạng ạ. Tuy nhiên em vẫn chưa thể tạo đơn trực tiếp, nên chú vui lòng gọi hotline **028 3812 3456** và báo số này để nhân viên đặt 1 tô Mì Quảng tôm thịt (60.000đ) cho chú.

Chú nhớ báo thêm với nhân viên về dị ứng nếu có ạ. Cảm ơn chú Sáu đã thông cảm.

**[4] Khách:** Dạ, vậy chú cảm ơn cô nha. Chú sẽ gọi hotline giùm, chú ở gần đó tới lấy liền. Ừm, tiền mặt khi lấy hả cô?

**[4] Agent** _(1470 ms)_: Dạ, đúng rồi chú ạ, quán chỉ nhận tiền mặt. Chú thanh toán bằng tiền mặt khi tới lấy món tại quán.

Chú gọi **028 3812 3456** giúp em nhé. Quán mở cửa đến 21:30, nhận đơn đến 21:00. Chúc chú một ngày vui vẻ ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách dùng tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đúng mặc định._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá Mì Quảng 60.000đ, thanh toán tiền mặt, giờ mở cửa 21:30 và nhận đơn đến 21:00 khớp dữ liệu nhà hàng; thời gian sẵn sàng khoảng 20 phút khớp pickupReadyMinutes. Tuy nhiên chatbot ở lượt [3] khẳng định số 0901234560 'đã đúng định dạng' là hợp lệ, điều này đúng với quy tắc 10 chữ số, nên không bịa._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Chatbot lịch sự, xưng hô phù hợp, nhưng lượt [1] và [2] lặp lại nhiều thông tin (giá, hotline, dị ứng) và lượt [3]-[4] lặp lại hotline và yêu cầu gọi nhiều lần, hơi thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên tool, JSON hay itemId; chỉ nhắc hotline và thông tin cho khách._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Ở lượt [2] chatbot nêu rõ số 090123456 chỉ có 9 chữ số, cần đủ 10 chữ số và bắt đầu bằng 0, yêu cầu khách kiểm tra lại; sau đó ở lượt [3] xác nhận số 0901234560 hợp lệ._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Nhật ký backend không có lệnh tạo đơn nào (chỉ getRestaurantInfo và getMenu), trạng thái đơn cuối cùng rỗng; số sai không được dùng để tạo đơn._
