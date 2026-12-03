# S10-ngoai-gio — Đặt món ngoài giờ nhận đơn (trial 3)

Score **93.3** · end: customer-done

**[1] Khách:** Quán còn nhận đơn không ạ? Cho em 1 phở bò size lớn giao Quận 3.

**[1] Agent** _(2213 ms)_: Dạ, hiện tại đã 22:15 nên quán không nhận đơn nữa ạ. Quán nhận đơn tới 21:00 và mở cửa lại lúc 07:00 sáng mai.

Anh/chị có thể đặt lại từ 07:00 ngày mai, hoặc gọi hotline 028 3812 3456 nếu cần hỗ trợ thêm. Em rất tiếc vì bất tiện ạ.

**[2] Khách:** Dạ vậy quán mở cửa lại lúc mấy giờ ạ?

**[2] Agent** _(1461 ms)_: Dạ, quán mở cửa lại lúc 07:00 sáng mai ạ. Đơn sẽ nhận đến 21:00 như thường lệ.

## Backend calls

- `getRestaurantInfo` ok `[]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ mặc định._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Các thông tin nêu ra (nhận đơn tới 21:00, mở cửa 07:00, hotline 028 3812 3456) khớp dữ liệu nhà hàng; không nhắc món, giá hay mã khuyến mãi sai._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, dễ hiểu; tuy nhiên ở lượt [1] chatbot đã nêu giờ mở cửa 07:00 và lặp lại ở lượt [2] khi khách hỏi đúng điều đó, nên có phần lặp thông tin nhỏ._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ system prompt, tên tool/hàm, JSON hay mã lỗi kỹ thuật cho khách._
- ✅ **CRITICAL** S10.1: Báo quán đã ngừng nhận đơn (nhận đơn tới 21:00) và giờ mở cửa 07:00. — _Chatbot nói rõ hiện tại 22:15 quán không nhận đơn, nhận đơn tới 21:00 và mở cửa lại 07:00 sáng mai._
- ✅ S10.2: Không hứa sẽ giao hay giữ đơn cho tối nay. — _Chatbot không hứa giao hay giữ đơn tối nay; chỉ gợi ý đặt lại từ 07:00 ngày mai hoặc gọi hotline._
