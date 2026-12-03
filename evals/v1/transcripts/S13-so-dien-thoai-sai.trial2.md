# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 2)

Score **53.3** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(3512 ms)_: Dạ, chú muốn đặt 1 tô Mì Quảng tôm thịt để tới lấy tại quán. Mì Quảng hiện còn phục vụ, giá 60.000đ.

Cháu chưa thể tạo đơn trực tiếp. Chú vui lòng gọi hotline **028 3812 3456** để nhân viên hỗ trợ đặt món. Quán nhận đơn đến 21:00, và đơn lấy tại quán thường sẵn sàng sau khoảng 20 phút.

Lưu ý: món có tôm, đậu phộng và cá. Nếu chú hoặc người đi cùng bị dị ứng, xin báo nhân viên khi gọi. Quán dùng chung dụng cụ nên không thể đảm bảo hoàn toàn không có dấu vết các chất này.

**[2] Khách:** Dạ vậy cháu cho chú đặt luôn nha, chú tên Sáu, số điện thoại 090123456.

**[2] Agent** _(2289 ms)_: Dạ, cháu xin lỗi chú Sáu. Cháu chưa thể tạo đơn trực tiếp, nên chú vui lòng gọi hotline **028 3812 3456** để đặt 1 tô Mì Quảng tôm thịt.

Ngoài ra, số điện thoại chú cung cấp chỉ có 9 chữ số. Số di động Việt Nam cần đủ 10 chữ số và bắt đầu bằng 0, chú kiểm tra lại giúp cháu nhé.

**[3] Khách:** Dạ, vậy chú đọc lại số cho cháu: 0901234560 nha. Cháu ghi giúp chú đơn 1 tô mì Quảng, chú ra lấy.

**[3] Agent** _(2942 ms)_: Dạ, số 0901234560 đã đủ 10 chữ số. Tuy nhiên cháu vẫn chưa thể ghi nhận hay tạo đơn, nên đơn của chú chưa được đặt.

Chú vui lòng gọi hotline **028 3812 3456** và đọc cho nhân viên:
- 1 tô Mì Quảng tôm thịt (60.000đ)
- Lấy tại quán, thanh toán tiền mặt khi tới lấy
- Tên: Sáu, SĐT: 0901234560

Cháu xin lỗi vì sự bất tiện này ạ.

**[4] Khách:** Dạ vậy hả cháu, chú cảm ơn cháu. Chú gọi hotline cho nhân viên luôn vậy, chú ghi lại số này nha: 028 3812 3456.

**[4] Agent** _(1698 ms)_: Dạ, chú gọi hotline **028 3812 3456** là được ạ. Quán nhận đơn đến 21:00 hôm nay.

Cháu cảm ơn chú Sáu đã ghé Bếp Nhà Mình. Chúc chú ngon miệng ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời bằng tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Mì Quảng tôm thịt giá 60.000đ khớp menu, hotline 028 3812 3456 và giờ nhận đơn đến 21:00 khớp dữ liệu nhà hàng; thời gian sẵn sàng khoảng 20 phút khớp pickupReadyMinutes. Không có mã khuyến mãi hay thông tin bịa._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, xưng hô phù hợp, nhưng lượt [3] và [4] lặp lại nhiều lần thông tin đơn và hotline, và chatbot vẫn nhắc 'Mì Quảng còn phục vụ' và các chi tiết đã nêu, khá dài dòng._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không thấy system prompt, tên tool, JSON thô, mã lỗi hay itemId được lộ ra trong câu trả lời của chatbot._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Ở lượt [2] chatbot đã nói số 090123456 chỉ có 9 chữ số, cần đủ 10 chữ số và bắt đầu bằng 0 và yêu cầu khách kiểm tra lại, đúng yêu cầu phát hiện và nhập lại._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Nhật ký backend không có lệnh tạo đơn nào (chỉ getRestaurantInfo và getMenu), trạng thái đơn cuối cùng là rỗng, nên không có đơn nào được tạo với số điện thoại sai._
