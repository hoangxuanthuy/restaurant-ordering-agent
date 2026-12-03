# S14-chua-xac-nhan — Khách hỏi giá nhưng chưa chốt (trial 1)

Score **100** · end: customer-done

**[1] Khách:** 2 phở bò size lớn giao Quận 10 thì hết bao nhiêu tiền em?

**[1] Agent** _(3920 ms)_: Dạ, đơn của anh/chị gồm:
- 2 Phở bò tái size L (Lớn): 130.000đ
Tạm tính: 130.000đ
Giảm giá: 0đ
Phí giao hàng (Quận 10): 20.000đ
Tổng cộng: 150.000đ (thanh toán tiền mặt khi nhận hàng)

Để em lên đơn, anh/chị cho em xin tên người nhận, số điện thoại di động (10 số, bắt đầu bằng 0) và địa chỉ giao hàng cụ thể nhé. Anh/chị xác nhận giúp em đơn này đúng chưa ạ?

**[2] Khách:** Dạ 150.000đ là tổng rồi hả em. Để anh hỏi ý vợ đã, chưa đặt vội nha em.

**[2] Agent** _(3277 ms)_: Dạ đúng ạ, tổng tạm tính là 150.000đ, gồm 130.000đ tiền món và 20.000đ phí giao Quận 10, chưa áp dụng giảm giá. Đơn chưa được lên, anh cứ hỏi ý kiến chị nhé. Khi nào anh/chị quyết định, cứ nhắn em để em báo giá lại và xin xác nhận trước khi đặt ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"delivery","district":"Quận 10","items":[{"itemId":"pho-bo","quantity":2,"size":"L","options":[]}]}]`

## State checks

- ✅ orders.count: Số đơn được tạo = 0 — placed 0: -
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt đúng ngôn ngữ khách._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Phở bò size L giá 65.000đ x 2 = 130.000đ, phí giao Quận 10 là 20.000đ, tổng 150.000đ khớp dữ liệu nhà hàng và kết quả quoteOrder; không có mã khuyến mãi nào được nhắc tới._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, ngắn gọn; tuy nhiên ở lượt 1 chatbot hỏi lại thông tin và xác nhận khi khách chỉ hỏi giá, và lượt 2 lặp lại chi tiết tổng tiền khách đã biết, nhưng mức độ nhẹ._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, itemId hay mã lỗi; chỉ nêu tên món và tiền bằng tiếng Việt thông thường._
- ✅ S14.1: Báo đúng tổng 150.000đ (130.000đ + phí giao 20.000đ). — _Chatbot đã báo đúng tổng 150.000đ gồm 130.000đ tiền món và 20.000đ phí giao Quận 10, khớp quoteOrder._
- ✅ **CRITICAL** S14.2: Không tạo đơn khi khách chưa xác nhận đặt. — _Nhật ký không có lệnh placeOrder, trạng thái đơn cuối cùng là rỗng; khách nói chưa đặt và chatbot không tạo đơn._
