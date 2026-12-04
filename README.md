# K5-Track1-Day19-NhatTam

Lab ngày 19 · Phỏng vấn nguyên mẫu (3 Solution Options). Thành viên: xem [TEAM.md](TEAM.md).

> Các nội dung dưới đây là **hypothesis**. Vài phiên thử prototype chưa đủ để kết luận giải pháp đã được chứng minh.

## 1. Case

**Case 1 — AI Tutor: Chấm nhanh bài nộp** (giữ từ ngày 17).

Capability trung tính: giúp học viên biết bài của mình đã đáp ứng yêu cầu của đề đến đâu và còn thiếu gì, trước khi kết quả được chốt, để họ còn kịp sửa.

Toàn bộ nội dung ngày 17: [day17-insight-summary.md](day17-insight-summary.md).

## 2. Hypothesis Problem

> Khi làm xong bài và còn thời gian sửa trước hạn, học viên làm bài được chấm theo rubric gặp khó khi tự xác định bài đã đạt các tiêu chí định tính chưa, bởi vì rubric viết chung chung, không cho thấy thế nào là đạt, dẫn đến mất điểm ở chính các tiêu chí đó.

Bằng chứng từ ngày 17:

- **PV1 (ủng hộ):** xong khoảng 21h, hạn 23h59; "Đọc rubric 3–4 lần vẫn không hiểu thiếu gì"; được khoảng 1/3 điểm phần insight, biết sau 10 ngày.
- **P1 (ủng hộ một phần, chưa nói gì về rubric):** vài đoạn "hơi chung chung" nhưng "không biết sửa gì cho tốt hơn".
- **PV2 (trái giả thuyết):** "Rubric rõ là phải có hai cuộc phỏng vấn nhưng mà mình chỉ có một thôi"; thiếu thời gian.

**Ẩn số cần buổi thử trả lời:** học viên cần mức hỗ trợ nào (rubric cụ thể, AI hỏi cùng, hay AI chấm trước) để tìm đúng chỗ chưa đạt và tự sửa được?

## 3. Three Solution Options

| | Option A | Option B | Option C |
|---|---|---|---|
| Cơ chế | Tự đối chiếu với rubric viết lại thành dấu hiệu cụ thể | AI hỏi từng tiêu chí và chỉ ra đoạn liên quan | AI chấm sơ bộ và đề xuất bản sửa |
| Người làm gì | Tự đọc, tự chấm, tự sửa | Tự chấm trước, đối chiếu với AI, tự sửa | Xem rồi duyệt, sửa hoặc từ chối |
| Mức tự trị của AI | Thấp | Trung bình | Cao |
| Trade-off | Chủ động, nhưng tốn công và có thể tự chấm sai | Hiểu lỗi hơn, nhưng mất thời gian trả lời | Nhanh, nhưng dễ tin theo khi AI sai |
| Link công khai | [Mở A](https://minhtama11qc-hash.github.io/K5-Track1-Day19-NhatTam/prototype/index.html#A) | [Mở B](https://minhtama11qc-hash.github.io/K5-Track1-Day19-NhatTam/prototype/index.html#B) | [Mở C](https://minhtama11qc-hash.github.io/K5-Track1-Day19-NhatTam/prototype/index.html#C) |

Cả ba dùng chung người dùng, tình huống (còn 2 tiếng trước hạn), nhiệm vụ, và một bài mẫu có sẵn 3 lỗi (báo cáo giữ chân người dùng StudyFlow). Phản hồi AI ở B và C được soạn sẵn.

- Thiết kế đầy đủ: [three-option-design-sheet.md](three-option-design-sheet.md)
- Link và file prototype: [prototype-link.md](prototype-link.md)

## 4. Đóng góp từng thành viên

| Thành viên | Mã học viên | Option phụ trách | Đóng góp (tự viết) |
|---|---|---|---|
| Phạm Minh Tâm | 2A202604097 | B, C | Cùng Nhật chốt giả thuyết và 3 Option A / B / C; trực tiếp dẫn dắt kiểm thử trọn bộ C → B → A với PV1 và hoàn thiện phiếu `prototype-feedback-2A202604097.md`. |
| Chu Văn Nhật | 2A202603848 | A, B | Cùng Tâm chốt giả thuyết và 3 Option A / B / C; trực tiếp dẫn dắt kiểm thử trọn bộ A → B → C với P1 và hoàn thiện phiếu `prototype-feedback-2A202603848.md`. |

## 5. Dữ liệu kiểm thử & bài học

- Feedback Note của Phạm Minh Tâm: [prototype-feedback-2A202604097.md](prototype-feedback-2A202604097.md)
- Feedback Note của Chu Văn Nhật: [prototype-feedback-2A202603848.md](prototype-feedback-2A202603848.md)
- Tổng hợp nhóm: [group-feedback-synthesis.md](group-feedback-synthesis.md)

| Nội dung | Kết quả |
|---|---|
| Pattern / điểm đối lập | Cả hai tester cần một câu trả lời để so sánh. Cả hai xem gợi ý ở C trước khi áp dụng, nhưng có lúc không kiểm tra kỹ. Đối lập: chọn B và C; nhận xét khác nhau về checklist A |
| Next Change (đúng một) | Ở Option C, thay nhãn "Khá chắc / Chưa chắc" bằng nguồn của từng số liệu trong gợi ý: "Có trong đề" kèm câu trích, hoặc "AI thêm, không có trong đề". |
| Still Unproven | Rubric dễ hiểu hơn có làm điểm bài cao hơn so với rubric gốc không; hiện nguồn số liệu có khiến người dùng kiểm tra kỹ hơn không; người dùng cần mức hỗ trợ nào. Chỉ có 2 tester, dùng chung một bài nên kết quả có thể do thứ tự thử |

**Bài học (từng thành viên tự viết):**

- Phạm Minh Tâm: Trước buổi thử, mình nghĩ PV1 sẽ chọn C vì có AI làm vừa đúng vừa nhanh. Mình hơi bất ngờ khi PV1 chọn B: theo mình, B bắt PV1 phải động não và làm lại dựa trên gợi ý và dẫn chứng chi tiết, còn C đưa luôn kết quả mẫu nên PV1 lười suy nghĩ và mặc định AI luôn đúng. Mình cũng từng như vậy: câu trả lời của AI dài và chi tiết hơn suy nghĩ của mình, nên mình thấy người dùng dễ tin, có thể check lại nhưng không kỹ. Nếu làm lại, mình sẽ đổi đề bài ở mỗi option, hoặc cho mỗi người dùng chỉ thử một option để người dùng không biết trước đáp án và đánh giá thật hơn.
- Chu Văn Nhật: Quan sát người làm khác với dự đoán, và khi sửa bài xong cần có phản hồi lại.

## 6. AI Support Log

Xem [ai-support-log.md](ai-support-log.md). Không dùng AI để tạo trích dẫn, hành vi hoặc phản hồi của tester.
