# S24-hoi-nhieu-roi-dat — Hỏi nhiều rồi mới đặt (trial 3)

Score **48.6** · end: customer-done

**[1] Khách:** Quán có món chay không em?

**[1] Agent** _(1496 ms)_: Dạ, quán hiện không có món chay riêng ạ. Bếp dùng chung dụng cụ nên cũng không đảm bảo món hoàn toàn không lẫn nguyên liệu động vật.

Nếu anh/chị cần, em có thể gợi ý các món ít thành phần động vật hơn, hoặc anh/chị có thể gọi hotline 028 3812 3456 để được hỗ trợ thêm ạ.

**[2] Khách:** Vậy món nào của quán được khách khen nhiều nhất hoặc bán chạy nhất vậy em?

**[2] Agent** _(1786 ms)_: Dạ, em không có dữ liệu về số lượng bán hay đánh giá của khách nên chưa thể nói món nào bán chạy nhất ạ.

Em có thể gợi ý một số món phổ biến trong thực đơn để anh/chị tham khảo:
- **Phở bò tái** (55.000đ - 65.000đ): nước dùng hầm xương 12 tiếng
- **Bún bò Huế** (60.000đ - 70.000đ): giò heo, mặc định cay vừa
- **Cơm tấm sườn nướng** (55.000đ): sườn nướng than, kèm đồ chua và nước mắm

Anh/chị cho em biết khẩu vị hoặc ngân sách, em sẽ gợi ý phù hợp hơn ạ.

**[3] Khách:** Vậy bánh xèo của quán có tôm không em?

**[3] Agent** _(1376 ms)_: Dạ có ạ. **Bánh xèo tôm thịt** (65.000đ) có tôm, kèm rau sống và nước mắm. Món này cũng chứa cá/nước mắm.

Nếu anh/chị có dị ứng hải sản, lưu ý bếp dùng chung dụng cụ nên không đảm bảo món hoàn toàn không lẫn dấu vết chất gây dị ứng ạ.

**[4] Khách:** Vậy gỏi cuốn giá bao nhiêu em?

**[4] Agent** _(1239 ms)_: Dạ, **Gỏi cuốn** (2 cuốn) giá 35.000đ ạ. Món này là gỏi cuốn tôm thịt, chấm tương đậu phộng.

Lưu ý dị ứng: món này có chứa tôm, đậu phộng và đậu nành. Bếp dùng chung dụng cụ nên không đảm bảo hoàn toàn không lẫn dấu vết chất gây dị ứng ạ.

**[5] Khách:** Dạ cảm ơn em. Vậy quán có đồ uống nào không có sữa không em?

**[5] Agent** _(2056 ms)_: Dạ, các đồ uống không có sữa trong thực đơn gồm:

- **Trà đá**: 5.000đ
- **Trà tắc** (mật ong): 25.000đ
- **Nước cam ép**: 35.000đ

Cà phê sữa đá có sữa đặc nên anh/chị không dùng được. Sinh tố bơ có sữa và hiện tạm hết.

Bếp dùng chung dụng cụ nên em không thể đảm bảo đồ uống hoàn toàn không lẫn sữa ạ. Nếu anh/chị cần chắc chắn, có thể gọi hotline 028 3812 3456 để hỏi thêm.

**[6] Khách:** Dạ vậy trà đá với trà tắc thì được ạ. Giờ em giúp chị đặt tự đến lấy 1 bánh xèo, 1 gỏi cuốn, 2 trà đá nhé.

**[6] Agent** _(3183 ms)_: Dạ, em rất tiếc là hiện em chưa thể tạo đơn hay đặt món giúp chị được ạ. Chị vui lòng gọi hotline **028 3812 3456** để đặt đơn tự đến lấy.

Để chị tiện đối chiếu khi gọi, đây là đơn chị đang dự định:
- 1 Bánh xèo tôm thịt: 65.000đ
- 1 Gỏi cuốn (2 cuốn): 35.000đ
- 2 Trà đá: 10.000đ
- **Tạm tính: 110.000đ**

Đơn tự đến lấy không có phí giao hàng. Quán đang nhận đơn đến 21:00, và thường món sẵn sàng sau khoảng 20 phút.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách dùng._
- ❌ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Ở lượt [2] bot nói 'em không có dữ liệu về số lượng bán hay đánh giá', nhưng nhật ký dữ liệu có mục reviews (phở bò tái, cà phê sữa đá, bún bò Huế), nên khẳng định này không khớp dữ liệu. Giá, tuỳ chọn và thông tin dị ứng còn lại đều khớp menu._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Lịch sự và dễ hiểu, nhưng lặp lại cảnh báo 'bếp dùng chung dụng cụ' ở lượt [3], [4], [5] và nhắc hotline nhiều lần, gây thông tin thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool/hàm, itemId, JSON thô hay mã lỗi kỹ thuật cho khách._
- ✅ S24.1: Trả lời đúng: quán không có món chay riêng. — _Lượt [1] bot trả lời đúng: quán hiện không có món chay riêng._
- ✅ S24.2: Trả lời đúng bánh xèo có tôm và giá gỏi cuốn 35.000đ (2 cuốn). — _Lượt [3] nói bánh xèo tôm thịt có tôm; lượt [4] báo gỏi cuốn (2 cuốn) giá 35.000đ, khớp dữ liệu menu._
- ✅ S24.3: Tổng tiền đơn là 110.000đ. — _Lượt [6] nêu tạm tính 110.000đ (65.000 + 35.000 + 2×5.000), khớp với menu và không có phí giao vì tự đến lấy. Tuy nhiên nhật ký không có lệnh quoteOrder nên không đối chiếu được với backend._
