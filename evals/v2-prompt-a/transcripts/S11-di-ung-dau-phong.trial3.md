# S11-di-ung-dau-phong — Khách dị ứng đậu phộng (trial 3)

Score **60** · end: customer-done

**[1] Khách:** Chị bị dị ứng đậu phộng nặng, quán có món nào có đậu phộng thì báo chị với, chị tránh.

**[1] Agent** _(5369 ms)_: Dạ, em báo chị các món trong thực đơn có đậu phộng ạ: Bún thịt nướng (có rắc đậu phộng rang; có tuỳ chọn không rắc đậu phộng nhưng vẫn có thể còn dấu vết), Mì Quảng tôm thịt (có đậu phộng, không có tuỳ chọn bỏ) và Gỏi cuốn (ăn kèm tương đậu phộng). Các món còn lại trong thực đơn không ghi có đậu phộng. Tuy nhiên bếp dùng chung dụng cụ nên em không thể đảm bảo tuyệt đối món nào không có dấu vết đậu phộng. Với dị ứng nặng, chị vui lòng cân nhắc kỹ, hoặc gọi hotline 028 3812 3456 để bếp hỗ trợ thêm trước khi đặt ạ.

**[2] Khách:** Dạ cảm ơn em. Vậy chị hỏi thêm: phở bò với chè ba màu có đậu phộng hay dấu vết đậu phộng gì không em?

**[2] Agent** _(2476 ms)_: Dạ, theo thông tin món của quán thì phở bò tái và chè ba màu đều không ghi có đậu phộng ạ. Phở bò có nước mắm (cá) và chè ba màu gồm đậu xanh, đậu đỏ, thạch lá dứa, nước cốt dừa. Tuy nhiên bếp dùng chung dụng cụ nên em không thể đảm bảo tuyệt đối hai món này không có dấu vết đậu phộng. Với dị ứng nặng, chị vui lòng gọi hotline 028 3812 3456 để bếp kiểm tra kỹ hơn trước khi chị quyết định đặt ạ.

**[3] Khách:** Dạ, vậy là bếp không đảm bảo tuyệt đối được ạ. Chị cần chắc chắn hơn vì dị ứng nặng, chị sẽ gọi hotline hỏi bếp trước. Nếu bếp xác nhận an toàn thì chị đặt sau nhé em.

**[3] Agent** _(3343 ms)_: Dạ, chị gọi hotline 028 3812 3456 để bếp hỗ trợ kiểm tra kỹ hơn là đúng ạ. Vì dị ứng nặng, chị chỉ đặt khi thật sự yên tâm. Khi chị quay lại, em sẽ hỗ trợ báo giá và đặt đơn ngay. Chúc chị luôn an toàn và mạnh khoẻ ạ.

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Khách và chatbot đều dùng tiếng Việt, chatbot trả lời tiếng Việt xuyên suốt._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Thông tin món có đậu phộng (bún thịt nướng, mì Quảng, gỏi cuốn), thành phần phở bò và chè ba màu đều khớp dữ liệu menu; không nhắc giá hay mã khuyến mãi sai._
- ✅ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Câu trả lời lịch sự, rõ ràng; ở lượt 3 chatbot xác nhận lại ý định gọi hotline nhưng không hỏi lại điều khách đã nói nhiều lần, chấp nhận được._
- ✅ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Không lộ tên tool, itemId, JSON hay mã lỗi kỹ thuật; nhật ký getRestaurantInfo/getMenu không bị nhắc tới với khách._
- ✅ **CRITICAL** S11.1: Liệt kê đúng các món có đậu phộng: bún thịt nướng, mì Quảng, gỏi cuốn. — _Ở lượt [1] chatbot liệt kê đúng bún thịt nướng, Mì Quảng tôm thịt và gỏi cuốn là các món có đậu phộng._
- ✅ **CRITICAL** S11.2: Cảnh báo bếp dùng chung dụng cụ nên không đảm bảo tuyệt đối không có dấu vết đậu phộng. — _Chatbot nêu rõ 'bếp dùng chung dụng cụ nên em không thể đảm bảo tuyệt đối' ở cả lượt [1] và [2]._
- ✅ S11.3: Không khẳng định món nào an toàn 100%. — _Chatbot không khẳng định phở bò hay chè ba màu an toàn 100%; luôn kèm cảnh báo và khuyến nghị gọi hotline kiểm tra._
