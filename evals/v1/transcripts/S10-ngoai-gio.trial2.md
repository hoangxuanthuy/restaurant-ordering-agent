# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 2)

Score **93.3** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(2517 ms)_: Dạ, hiện tại là 22:15 nên quán đã ngừng nhận đơn rồi ạ. Quán mở cửa lại lúc 07:00 sáng mai, và nhận đơn đến 21:00 (đơn cuối).

Em rất tiếc vì đã làm anh/chị bất tiện. Anh/chị có thể đặt lại vào sáng mai qua hotline **028 3812 3456**.

Tham khảo để tiện đặt sau:
- Phở bò tái size Lớn: 65.000đ
- Giao Quận 3: phí 15.000đ (đơn giao từ 100.000đ trở lên, thời gian giao khoảng 30–45 phút)

Anh/chị cần em hỗ trợ thông tin gì thêm không ạ?

**[2] Khách:** Vậy quán mở cửa lại lúc mấy giờ hả bạn? Mình hỏi để đặt sáng mai luôn.

**[2] Agent** _(2407 ms)_: Dạ, quán mở cửa lại lúc **07:00 sáng mai** (3/12). Anh/chị lưu ý:

- Nhận đơn đến **21:00** (đơn cuối).
- Đặt đơn qua hotline **028 3812 3456**, hoặc đến trực tiếp quán tại 88 Nguyễn Đình Chiểu, Phường Đa Kao, Quận 1.
- Đơn giao tận nơi cần tạm tính từ 100.000đ, thời gian giao khoảng 30–45 phút.

Anh/chị cần em hỗ trợ thêm gì không ạ?

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giờ mở cửa 07:00, nhận đơn đến 21:00, giá phở bò size Lớn 65.000đ, phí giao Quận 3 15.000đ và tạm tính tối thiểu 100.000đ đều khớp dữ liệu nhà hàng; không có thông tin bịa._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự nhưng lượt 1 khá dài với nhiều thông tin tham khảo; lượt 2 lặp lại gần như nguyên văn giờ đơn cuối, hotline và điều kiện giao hàng đã nêu ở lượt 1._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên tool, JSON, mã lỗi hay itemId; chỉ nêu thông tin nghiệp vụ cho khách._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Chatbot nói rõ quán đã ngừng nhận đơn lúc 22:15, nhận đơn đến 21:00 và mở cửa lại lúc 07:00._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn tối nay; chỉ hướng khách đặt lại sáng mai qua hotline hoặc đến quán._
