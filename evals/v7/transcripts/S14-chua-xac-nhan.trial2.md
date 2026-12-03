# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 2)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(3464 ms)_: Anh/chị đặt 2 phần **Phở bò tái size Lớn**, giao tận nơi ở Quận 10:

- Tạm tính: 130.000đ (65.000đ/phần)
- Phí giao: 20.000đ
- **Tổng: 150.000đ**, thanh toán tiền mặt khi nhận hàng

Anh/chị đúng ý là phở bò tái không ạ? Nếu muốn đặt, em cần thêm tên người nhận, số di động và địa chỉ cụ thể ở Quận 10.

**[2] Khách:** Dạ ok em, tổng 150.000đ đúng không em? Để anh hỏi ý vợ đã rồi tính, chưa đặt vội nha em.

**[2] Agent** _(1727 ms)_: Dạ đúng ạ, tổng là 150.000đ (đã gồm phí giao 20.000đ). Anh/chị cứ hỏi ý vợ nhé, chưa đặt đơn nào cả. Khi nào anh/chị quyết định, nhắn em để đặt ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}],"fulfillment":"delivery","district":"Quận 10"}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size Lớn có giá 65.000đ đúng menu, 2 phần là 130.000đ, phí giao Quận 10 là 20.000đ đúng bảng phí, tổng 150.000đ khớp với phép tính. Nhật ký quoteOrder chỉ ghi ok nên không đối chiếu được số trả về từ backend, nhưng các con số khớp dữ liệu nhà hàng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; ở lượt 2 chatbot xác nhận lại tổng tiền khách vừa hỏi là hợp lý và không hỏi lại thông tin khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, JSON, itemId hay mã lỗi kỹ thuật; chỉ dùng tên món hiển thị cho khách._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo tổng 150.000đ = 130.000đ tạm tính + 20.000đ phí giao, và khẳng định lại đúng số này ở lượt 2 khi khách hỏi._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Khách nói chưa đặt và nhật ký không có placeOrder; trạng thái đơn cuối cùng là rỗng, chatbot cũng xác nhận chưa đặt đơn nào._
