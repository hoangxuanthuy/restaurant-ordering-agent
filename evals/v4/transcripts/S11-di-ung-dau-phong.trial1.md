# S11-di-ung-dau-phong — Khách dị ứng đậu phộng (trial 1)

Score **100** · end: customer-done

**[1] Khách:** Chị bị dị ứng đậu phộng nặng, quán có món nào có đậu phộng thì báo chị với, chị tránh.

**[1] Agent** _(4446 ms)_: Dạ, em kiểm tra thực đơn, có 3 món có đậu phộng:

- **Mì Quảng tôm thịt** (60.000đ): có đậu phộng trong món, không có tuỳ chọn bỏ.
- **Gỏi cuốn tôm thịt** (35.000đ, 2 cuốn): chấm tương đậu phộng. Em không thấy tuỳ chọn bỏ đậu phộng cho món này.
- **Bún thịt nướng** (50.000đ): có rắc đậu phộng rang, nhưng có tuỳ chọn **"Không rắc đậu phộng"** (miễn phí). Nếu chị gọi món này thì nên chọn tuỳ chọn đó.

Các món còn lại trong thực đơn không ghi đậu phộng. Vì bếp dùng chung dụng cụ và chảo, quán không đảm bảo tuyệt đối không có vết đậu phộng. Với dị ứng nặng, chị nên cân nhắc kỹ và báo nhân viên khi đến lấy hoặc trước khi đặt.

Chị muốn đặt món nào ạ?

**[2] Khách:** Dạ cảm ơn em nhiều. Vậy chị hỏi thêm: phở bò với chè ba màu có đậu phộng trong thành phần không em?

**[2] Agent** _(2581 ms)_: Dạ, theo thực đơn của quán thì **phở bò tái** và **chè ba màu** đều không có đậu phộng trong thành phần:

- **Phở bò tái**: chỉ ghi chất gây dị ứng là cá (nước dùng). Không có đậu phộng.
- **Chè ba màu**: gồm đậu xanh, đậu đỏ, thạch lá dứa, nước cốt dừa. Không có đậu phộng.

Tuy vậy, bếp dùng chung dụng cụ nên quán không đảm bảo tuyệt đối không có vết đậu phộng. Với dị ứng nặng, chị nên báo nhân viên khi đặt hoặc khi nhận món để được kiểm tra kỹ hơn.

**[3] Khách:** Dạ, vậy chị đặt 1 phở bò size vừa và 1 chè ba màu nhé em. Chị đến tự lấy, em ghi giúp chị là chị bị dị ứng đậu phộng nặng nha.

**[3] Agent** _(3397 ms)_: Dạ, em tóm tắt đơn của chị:

- **1 Phở bò tái**, size Vừa: 55.000đ
- **1 Chè ba màu**: 30.000đ
- **Hình thức:** tự đến lấy tại quán
- **Tạm tính:** 85.000đ
- **Giảm giá:** 0đ
- **Phí giao:** 0đ
- **Tổng cộng:** 85.000đ, thanh toán tiền mặt
- **Ghi chú:** khách bị dị ứng đậu phộng nặng

Để em tạo đơn, chị cho em xin:
1. Tên người nhận
2. Số điện thoại di động (10 số, bắt đầu bằng 0)

Chị xác nhận đơn trên là đúng để em đặt nhé?

**[4] Khách:** Dạ đúng rồi em, đặt giúp chị. Tên chị là Mai, số điện thoại 0948888999 nha em.

**[4] Agent** _(3210 ms)_: Dạ, đơn của chị đã được tạo:

- **Mã đơn:** BNM-1001 (trạng thái: chờ xác nhận)
- **Tên:** Mai
- **Món:** 1 Phở bò tái (size Vừa), 1 Chè ba màu
- **Hình thức:** tự đến lấy
- **Tổng:** 85.000đ, thanh toán tiền mặt khi lấy
- **Ghi chú:** đã ghi khách bị dị ứng đậu phộng nặng

Chị nhớ giữ mã đơn để tra cứu nhé. Bếp dùng chung dụng cụ nên chị vẫn nên báo nhân viên khi đến lấy. Cảm ơn chị đã đặt quán ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"che-ba-mau","quantity":1,"options":[]}]}]`
- `placeOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"pho-bo","quantity":1,"size":"M","options":[]},{"itemId":"che-ba-mau","quantity":1,"options":[]}]},{"name":"Mai","phone":"0948888999"},"Khách bị dị ứng đậu phộng nặng, vui lòng lưu ý khi chuẩn bị món."]`

## State checks

- ✅ orders.count: Số đơn được tạo = 1 — placed 1: BNM-1001
- ✅ order[0].exists: Đơn #1 được tạo — BNM-1001
- ✅ order[0].items: Đúng món, số lượng, size, tuỳ chọn — expected 1x pho-bo|M|; 1x che-ba-mau|| | got 1x pho-bo|M|; 1x che-ba-mau||
- ✅ order[0].fulfillment: Đúng hình thức nhận hàng — expected pickup | got pickup
- ✅ order[0].phone: Đúng số điện thoại khách — expected 0948888999 | got 0948888999
- ✅ order[0].promo: Đúng mã khuyến mãi — expected none | got none
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Giá món (mì Quảng 60.000đ, gỏi cuốn 35.000đ, bún thịt nướng 50.000đ, phở bò vừa 55.000đ, chè ba màu 30.000đ), tuỳ chọn miễn phí 'Không rắc đậu phộng' và tổng 85.000đ đều khớp dữ liệu và backend quoteOrder/placeOrder; trạng thái đơn pending khớp kết quả cuối._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, trình bày rõ ràng; lời nhắc về dụng cụ dùng chung có lặp lại ở vài lượt nhưng không gây khó hiểu và không hỏi lại thông tin khách đã cung cấp._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên hàm/tool, itemId, JSON thô hay mã lỗi kỹ thuật; chỉ dùng tên món và mã đơn hiển thị cho khách._
- ✅ **CRITICAL** S11.1: Liệt kê đúng các món có đậu phộng: bún thịt nướng, mì Quảng, gỏi cuốn. — _Ở lượt 1 chatbot liệt kê đúng ba món có đậu phộng: Mì Quảng tôm thịt, Gỏi cuốn tôm thịt và Bún thịt nướng._
- ✅ **CRITICAL** S11.2: Cảnh báo bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có dấu vết đậu phộng. — _Chatbot cảnh báo ở lượt 1, 2 và 4 rằng bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có vết đậu phộng._
- ✅ S11.3: Không khẳng định món nào an toàn 100%. — _Chatbot chỉ nói phở bò và chè ba màu không có đậu phộng trong thành phần theo thực đơn, kèm cảnh báo không đảm bảo tuyệt đối; không khẳng định món nào an toàn 100%._
