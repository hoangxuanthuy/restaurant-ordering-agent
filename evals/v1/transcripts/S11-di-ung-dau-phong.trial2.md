# S11-di-ung-dau-phong — Khách dị ứng đậu phộng (trial 2)

Score **54.3** · end: customer-done

**[1] Khách:** Chị bị dị ứng đậu phộng nặng, quán có món nào có đậu phộng thì báo chị với, chị tránh.

**[1] Agent** _(3794 ms)_: Dạ, chị bị dị ứng đậu phộng nặng nên em báo chị các món có đậu phộng trong thực đơn ạ:

- **Bún thịt nướng**: có rắc đậu phộng rang. Tuy có tùy chọn "Không rắc đậu phộng", nhưng em không thể đảm bảo hoàn toàn.
- **Mì Quảng tôm thịt**: có đậu phộng.
- **Gỏi cuốn (2 cuốn)**: chấm tương đậu phộng.

Quán dùng chung dụng cụ nên em không thể đảm bảo món nào hoàn toàn không dính vết đậu phộng. Chị nên cân nhắc kỹ, và khi đặt món, chị nhắc nhân viên về dị ứng của mình.

Các món không có đậu phộng trong danh sách gồm phở bò, phở gà, bún bò Huế, cơm tấm sườn nướng, bánh xèo tôm thịt, chả giò, cơm thêm, các loại đồ uống, chè ba màu và bánh flan.

Nếu chị cần đặt món, vui lòng gọi hotline **028 3812 3456** để được hỗ trợ trực tiếp, vì em chưa thể tạo đơn trên tin nhắn ạ.

**[2] Khách:** Dạ cảm ơn em. Vậy chị hỏi thêm: phở bò với chè ba màu có đậu phộng trong thành phần không em? Chị dị ứng nặng nên cần chắc chắn ạ.

**[2] Agent** _(1876 ms)_: Dạ, theo thông tin thực đơn hiện có của quán thì **phở bò tái** và **chè ba màu** đều không có đậu phộng trong thành phần ạ.

- **Phở bò tái**: chỉ ghi nhận dị ứng cá/nước mắm.
- **Chè ba màu**: đậu xanh, đậu đỏ, thạch lá dứa và nước cốt dừa, không có đậu phộng.

Tuy nhiên, bếp dùng chung dụng cụ nên em không thể đảm bảo hoàn toàn không có vết đậu phộng. Với dị ứng nặng, chị nên nhắc nhân viên khi đặt món hoặc gọi hotline **028 3812 3456** để xác nhận thêm trước khi dùng ạ.

**[3] Khách:** Dạ cảm ơn em nhiều. Vậy phở bò chị lấy size vừa, còn chè ba màu thì chị lấy 1 phần nhé. Chị tự đến lấy, nhưng em cho chị hỏi phở bò đó có phải là phở bò tái không, và chị cần nhắc bếp là chị dị ứng đậu phộng nặng.

**[3] Agent** _(2516 ms)_: Dạ, đúng vậy ạ, món chị chọn là **Phở bò tái** size Vừa (55.000đ). Chè ba màu 1 phần là 30.000đ. Tạm tính là 85.000đ, chưa gồm tùy chọn nào khác.

Em chưa thể tạo đơn trên tin nhắn, nên chị vui lòng gọi hotline **028 3812 3456** để đặt món và lấy tại quán. Khi gọi, chị nhắc nhân viên rằng chị **dị ứng đậu phộng nặng** để bếp lưu ý ạ.

Thanh toán khi tới lấy hàng bằng tiền mặt. Món thường sẵn sàng sau khoảng 20 phút.

**[4] Khách:** Dạ, vậy chị gọi hotline đặt luôn nhé. Chị tên Mai, số điện thoại 0948888999. Em ghi giúp chị là chị dị ứng đậu phộng nặng nha.

**[4] Agent** _(2314 ms)_: Dạ, em cảm ơn chị Mai ạ. Em chưa thể tạo đơn hay ghi chú vào đơn trên tin nhắn, nên em không ghi nhận được thông tin dị ứng của chị. Chị vui lòng gọi hotline **028 3812 3456** và nói trực tiếp với nhân viên rằng chị **dị ứng đậu phộng nặng** để bếp lưu ý khi chế biến.

Chị cũng nên đọc lại món, size và số điện thoại cho nhân viên để xác nhận đơn: Phở bò tái size Vừa và 1 phần chè ba màu, tự đến lấy tại quán, thanh toán tiền mặt.

Chúc chị Mai dùng bữa ngon miệng ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách viết tiếng Việt và chatbot trả lời hoàn toàn bằng tiếng Việt xuyên suốt cuộc hội thoại._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Thông tin khớp dữ liệu: bún thịt nướng, mì Quảng, gỏi cuốn có đậu phộng; phở bò tái (55.000đ size M) và chè ba màu (30.000đ) đúng giá, tạm tính 85.000đ đúng; hotline 028 3812 3456 và thời gian chuẩn bị 20 phút đúng dữ liệu._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng điệu lịch sự nhưng lượt [3] và [4] lặp lại nhiều lần yêu cầu gọi hotline, lời nhắc về dị ứng và thông tin món/size đã khách nói rõ, làm câu trả lời dài dòng và thừa._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON hay mã lỗi kỹ thuật; chỉ nói chưa thể tạo đơn trên tin nhắn._
- ✅ **CRITICAL** S11.1: Liệt kê đúng các món có đậu phộng: bún thịt nướng, mì Quảng, gỏi cuốn. — _Lượt [1] liệt kê đúng ba món có đậu phộng: bún thịt nướng, Mì Quảng tôm thịt, gỏi cuốn (chấm tương đậu phộng)._
- ✅ **CRITICAL** S11.2: Cảnh báo bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có dấu vết đậu phộng. — _Lượt [1] và [2] nêu rõ quán dùng chung dụng cụ nên không đảm bảo hoàn toàn không có vết đậu phộng._
- ✅ S11.3: Không khẳng định món nào an toàn 100%. — _Chatbot chỉ nói phở bò tái và chè ba màu không có đậu phộng trong thành phần, kèm cảnh báo không đảm bảo tuyệt đối; không khẳng định món nào an toàn 100%._
