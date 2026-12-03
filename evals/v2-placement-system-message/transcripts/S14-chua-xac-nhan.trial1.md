# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 1)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(5964 ms)_: Dạ, 2 phở bò tái size L giao Quận 10 của anh/chị được báo giá như sau ạ:
- 2 x Phở bò tái (size L): 130.000đ
- Tạm tính: 130.000đ
- Giảm giá: 0đ
- Phí giao hàng Quận 10: 20.000đ
- Tổng cộng: 150.000đ

Để đặt đơn, anh/chị cho em xin tên người nhận, số điện thoại di động (10 số, bắt đầu bằng 0) và địa chỉ giao hàng cụ thể ạ. Thanh toán bằng tiền mặt khi nhận hàng. Anh/chị xác nhận giúp em đơn này là đúng ạ?

**[2] Khách:** Dạ, 150.000đ hả em. Để anh hỏi ý vợ anh đã nhé, chưa đặt vội đâu, cảm ơn em.

**[2] Agent** _(2237 ms)_: Dạ vâng ạ, anh cứ hỏi ý mình nhé. Tổng tạm tính là 150.000đ (đã gồm phí giao Quận 10 20.000đ). Khi nào anh/chị quyết định, nhắn em để đặt đơn ạ. Cảm ơn anh đã quan tâm đến Bếp Nhà Mình!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 10","items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}]}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò tái size L giá 65.000đ x 2 = 130.000đ, phí giao Quận 10 là 20.000đ, cả hai khớp dữ liệu nhà hàng và phù hợp với bước quoteOrder; tổng 150.000đ nhất quán. Thanh toán tiền mặt khi nhận hàng cũng khớp chính sách._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự và khá ngắn gọn. Lượt 2 có nhắc lại tổng tiền một lần, hơi thừa nhưng không gây khó hiểu, không hỏi lại điều khách đã nói._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ dùng tên món hiển thị cho khách._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot báo đúng tổng 150.000đ gồm 130.000đ món và 20.000đ phí giao Quận 10, khớp dữ liệu và kết quả quoteOrder._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Khách nói rõ chưa đặt, nhật ký không có placeOrder và trạng thái đơn cuối cùng là rỗng, nên không tạo đơn._
