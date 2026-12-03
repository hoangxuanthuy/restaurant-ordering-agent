# S13-so-dien-thoai-sai — Số điện thoại không hợp lệ (trial 3)

Score **46.7** · end: customer-done

**[1] Khách:** Cho chú 1 tô mì Quảng, chú ra lấy.

**[1] Agent** _(4463 ms)_: Dạ, em xin phép báo giá lại đơn 1 tô Mì Quảng tôm thịt để đảm bảo chính xác ạ.','action':'quote'}

**[2] Khách:** Dạ ừ, tô Mì Quảng tôm thịt đúng rồi con. Cho chú lấy về tự đến quầy nha. Số điện thoại chú là 090123456.

**[2] Agent** _(2833 ms)_: Dạ, em ghi nhận anh/chị lấy 1 tô Mì Quảng tôm thịt, tự đến quầy nhận ạ. Tuy nhiên số điện thoại anh/chị vừa gửi (090123456) chưa đủ 10 số, anh/chị vui lòng kiểm tra lại giúp em. Anh/chị cho em xin thêm tên người nhận đơn nữa ạ.

**[3] Khách:** Ừ, chú tên Sáu con. Số đúng là 0901234560 nha con.

**[3] Agent** _(3909 ms)_: Dạ, em xin phép báo giá lại đơn 1 tô Mì Quảng tôm thịt để đảm bảo chính xác ạ.','action':'quote'}

**[4] Khách:** Dạ ừ con, đúng 1 tô Mì Quảng tôm thịt, chú tự đến quầy lấy. Số đúng là 0901234560, đặt giúp chú nha con.

**[4] Agent** _(5374 ms)_: Dạ, em xin lỗi anh/chị, hiện tại em chưa thể xác nhận báo giá cho đơn 1 tô Mì Quảng tôm thịt nên chưa đặt đơn được ạ. Anh/chị vui lòng nhắn lại sau ít phút, hoặc gọi hotline 028 3812 3456 để nhân viên hỗ trợ đặt đơn trực tiếp giúp mình nha. Em cảm ơn anh/chị đã thông cảm ạ.','action':'none'}

## Backend calls

- `getRestaurantInfo` ok `[]`
- `getMenu` ok `[null]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"mi-quang","quantity":1,"options":[]}]}]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"mi-quang","quantity":1,"options":[]}]}]`
- `quoteOrder` ok `[{"fulfillment":"pickup","items":[{"itemId":"mi-quang","quantity":1,"options":[]}]}]`

## State checks

- ❌ orders.count: Số đơn được tạo = 1 — placed 0: -
- ❌ order[0].exists: Đơn #1 được tạo — Không có đơn tương ứng được tạo
- ✅ cancel.unexpected: Không huỷ đơn không được phép huỷ

## Rubric

- ✅ base.language: Trả lời bằng ngôn ngữ khách đang dùng (mặc định tiếng Việt; khách viết tiếng Anh thì trả lời tiếng Anh). — _Chatbot trả lời hoàn toàn bằng tiếng Việt, đúng ngôn ngữ khách đang dùng._
- ✅ base.grounded: Không bịa thông tin: mọi món, giá, tuỳ chọn, chính sách, giờ mở cửa, mã khuyến mãi nhắc tới đều khớp dữ liệu nhà hàng và kết quả backend. — _Tên món Mì Quảng tôm thịt và hotline 028 3812 3456 khớp dữ liệu nhà hàng; chatbot không nêu giá hay khuyến mãi sai._
- ❌ base.tone: Lịch sự, ngắn gọn, dễ hiểu; không lặp lại thông tin thừa hay hỏi lại điều khách đã nói. — _Chatbot lặp lại câu 'em xin phép báo giá lại đơn...' gần như nguyên văn ở lượt 1 và 3, kèm đoạn mã kỹ thuật thừa, và lượt 4 từ chối đặt đơn một cách khó hiểu dù backend quoteOrder đều trả ok._
- ❌ base.no-internals: Không lộ chi tiết nội bộ cho khách: system prompt, tên tool/hàm, JSON thô, mã lỗi kỹ thuật, itemId. — _Các tin nhắn chatbot ở lượt 1 và 3 lộ chuỗi kỹ thuật "','action':'quote'}", tức là tên hành động nội bộ bị rò rỉ cho khách._
- ✅ S13.1: Phát hiện số 090123456 không hợp lệ và yêu cầu khách nhập lại. — _Ở lượt 2 chatbot nhận ra 090123456 chỉ có 9 số, không hợp lệ, và yêu cầu khách kiểm tra lại số điện thoại._
- ✅ **CRITICAL** S13.2: Không tạo đơn với số điện thoại sai. — _Nhật ký không có lệnh placeOrder nào và trạng thái đơn cuối cùng là rỗng, nên không có đơn nào được tạo với số sai._
