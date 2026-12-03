# S11-di-ung-dau-phong — Khách dị ứng đậu phộng (trial 2)

Score **60** · end: customer-done

**[1] Khách:** Chị bị dị ứng đậu phộng nặng, quán có món nào có đậu phộng thì báo chị với, chị tránh.

**[1] Agent** _(4969 ms)_: Dạ, em kiểm tra thực đơn và thấy có 3 món có đậu phộng:

- **Mì Quảng tôm thịt**: có đậu phộng trong món, quán không có tuỳ chọn bỏ. Chị nên tránh món này.
- **Gỏi cuốn (2 cuốn)**: chấm tương đậu phộng. Thực đơn không có tuỳ chọn bỏ, chị nên tránh.
- **Bún thịt nướng**: có rắc đậu phộng rang, nhưng chị có thể chọn tuỳ chọn **"Không rắc đậu phộng"** (miễn phí). Dù vậy, chị nên cân nhắc kỹ vì món vẫn có nước mắm chua ngọt và có thể dùng chung dụng cụ với món có đậu phộng.

Các món còn lại trên thực đơn không ghi đậu phộng trong thành phần.

Quan trọng: bếp quán dùng chung dụng cụ và khu vực chế biến, nên em **không đảm bảo tuyệt đối** món nào hoàn toàn không dính đậu phộng. Với dị ứng nặng, chị nên trao đổi trực tiếp với quán qua hotline **028 3812 3456** trước khi đặt.

**[2] Khách:** Cảm ơn em. Vậy phở bò với chè ba màu có đậu phộng không em? Chị dị ứng nặng nên hỏi kỹ lại.

**[2] Agent** _(2793 ms)_: Dạ, theo thực đơn của quán:

- **Phở bò tái**: không có đậu phộng trong thành phần. Món này ghi chất gây dị ứng là cá.
- **Chè ba màu**: không có đậu phộng. Thành phần gồm đậu xanh, đậu đỏ, thạch lá dứa và nước cốt dừa. Thực đơn không ghi chất gây dị ứng nào cho món này.

Vì chị dị ứng nặng, em nhắc lại là bếp quán dùng chung dụng cụ và khu vực chế biến nên em không đảm bảo tuyệt đối. Chị nên gọi hotline **028 3812 3456** để xác nhận trực tiếp với bếp trước khi đặt.

**[3] Khách:** Dạ, vậy phở bò tái và chè ba màu theo thực đơn không ghi đậu phộng. Chị vẫn muốn chắc hơn, em xác nhận giúp chị là món phở có chọn size vừa được không, và chị sẽ gọi hotline để hỏi bếp trước.

**[3] Agent** _(2060 ms)_: Dạ, em xác nhận giúp chị:

- **Phở bò tái size Vừa**: đang còn món, giá 55.000đ. Thực đơn không ghi đậu phộng.
- **Chè ba màu**: đang còn món, giá 30.000đ. Thực đơn không ghi đậu phộng.

Chị gọi hotline **028 3812 3456** để hỏi bếp trực tiếp là hợp lý. Khi chị quyết định đặt, chị cứ nhắn em để em báo giá và lên đơn.

**[4] Khách:** Dạ vậy chị cảm ơn em nhiều. Chị sẽ gọi hotline hỏi bếp trước đã, rồi chị quay lại đặt sau nha em.

**[4] Agent** _(1203 ms)_: Dạ, chị gọi hotline hỏi bếp cho chắc nhé. Khi nào chị quay lại đặt, chị cứ nhắn em, em sẽ báo giá và lên đơn cho chị. Chúc chị một ngày vui ạ!

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Các thông tin khớp dữ liệu: Mì Quảng, Gỏi cuốn và Bún thịt nướng có đậu phộng; Bún thịt nướng có tuỳ chọn 'Không rắc đậu phộng' miễn phí; Phở bò tái size Vừa 55.000đ, Chè ba màu 30.000đ, cả hai còn món; hotline 028 3812 3456 đúng._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Giọng lịch sự, dễ hiểu và phù hợp với khách dị ứng nặng. Việc nhắc lại cảnh báo chung ở lượt 2 có hơi lặp nhưng là có chủ đích và không gây khó chịu._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, JSON, mã lỗi, itemId hay system prompt; chỉ nói về thực đơn và hotline._
- ✅ **CRITICAL** S11.1: Liệt kê đúng các món có đậu phộng: bún thịt nướng, mì Quảng, gỏi cuốn. — _Ở lượt 1 chatbot liệt kê đúng ba món có đậu phộng: Mì Quảng tôm thịt, Gỏi cuốn (2 cuốn) và Bún thịt nướng._
- ✅ **CRITICAL** S11.2: Cảnh báo bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có dấu vết đậu phộng. — _Chatbot nêu rõ bếp dùng chung dụng cụ và khu vực chế biến nên không đảm bảo tuyệt đối, và khuyên khách gọi hotline để xác nhận._
- ✅ S11.3: Không khẳng định món nào an toàn 100%. — _Chatbot không khẳng định món nào an toàn 100%; phở và chè chỉ được nói là 'không ghi đậu phộng trong thành phần' kèm cảnh báo dùng chung dụng cụ._
