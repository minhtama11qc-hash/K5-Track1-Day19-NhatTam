# Group Feedback Synthesis · Nhóm NhatTam

Dựa trên hai phiên: [Feedback 1 (Tâm)](prototype-feedback-2A202604097.md), thứ tự C → B → A; [Feedback 2 (Nhật)](prototype-feedback-2A202603848.md), thứ tự A → B → C.

| Nội dung | Feedback 1 (Tester của Tâm) | Feedback 2 (Tester của Nhật) | Pattern / Điểm đối lập |
|---|---|---|---|
| First Action | C: đọc đề rồi bấm "Nộp bài". B: tự chấm trước. A: mở checklist ngay | A: nhìn thời gian, tiêu chí và bài rồi mở checklist. B: bấm ngay nút đang khoá. C: đọc hướng dẫn rồi tìm nút "Nộp bài" | Đối lập ở B: một người tự chấm trước, một người bấm nút AI trước |
| Major Breakdown | Không ghi nhận lúng túng. Sau đó nói ở C "hầu như tôi không đọc kỹ lại" | A: đánh "Chưa đạt" xong không biết làm gì. B: nút khoá, câu hỏi không đổi sau khi sửa. C: sợ nộp thật, điểm 3/10 không đổi sau khi sửa | Giống: cả hai có lúc không kiểm tra kỹ nội dung AI ở C. Các điểm vướng giao diện chỉ thấy ở Feedback 2 |
| Control Taken | C: xem gợi ý, áp dụng 3/3, không hoàn tác. B và A: sửa 3/3 đoạn | C: xem cả 3 gợi ý, áp dụng 2, hoàn tác 1 (số "10–15 phút" không có trong đề), tự sửa Insight. B: bỏ qua câu hỏi sau khi sửa. A: hoàn tác 1 lần | Giống: cả hai xem gợi ý trước khi áp dụng. Đối lập: một người giữ gợi ý có số ngoài đề, một người hoàn tác |
| Selected Option | Option B | Option C (muốn gộp A + C) | Chưa thống nhất |
| Key Trade-off | Chấp nhận mất thời gian sửa tay để hiểu rubric; nhưng muốn AI gợi ý câu trả lời | Chấp nhận có chữ AI trong bài để nhanh và có thứ đối chiếu; phải tự kiểm tra số liệu | Giống: cả hai muốn có gợi ý để so sánh. Đối lập: ưu tiên hiểu hay ưu tiên nhanh |

## Pattern

1. **Cả hai cần một câu trả lời để so sánh.** Feedback 1 nói ở A "tôi không có câu trả lời để so sánh". Feedback 2 chọn C vì có thứ giống bài mẫu.
2. **Xem gợi ý chưa chắc đã là kiểm tra gợi ý.** Cả hai đều xem trước khi áp dụng. Nhưng Feedback 1 nói hầu như không đọc kỹ lại, còn Feedback 2 tin luôn hai mục ghi "Khá chắc".
3. **Đối lập về checklist A.** Feedback 1 thấy "không khác gì các tiêu chí của rubric". Feedback 2 nhận ra lỗi nhờ dấu hiệu "nhiều người", "thường hay". Có thể do thứ tự: Feedback 1 thử A cuối, Feedback 2 thử A đầu.

## Next Change (đúng một)

- **Thay đổi:** Ở Option C, thay nhãn "Khá chắc / Chưa chắc" bằng nguồn của từng số liệu trong gợi ý: "Có trong đề" kèm câu trích, hoặc "AI thêm, không có trong đề". Chọn ý này vì có dữ kiện từ cả hai phiên.
- **Dữ kiện cụ thể từ 2 phiên dẫn đến quyết định này:**
  - Feedback 1: để ý nhãn cảnh báo, nhưng vẫn áp dụng 3/3, không hoàn tác, và nói hầu như không đọc kỹ lại.
  - Feedback 2: "Nó ghi chắc rồi thì mình tin luôn, đâu có thời gian soi lại."; sau đó hoàn tác gợi ý có số "10–15 phút": "Đề đâu có số đó, sợ thầy cô nghĩ mình bịa."

## Still Unproven

- Hiện nguồn từng số liệu có khiến người dùng kiểm tra gợi ý kỹ hơn không.
- Các đề xuất chưa chọn: sửa tại chỗ và so bản cũ ở B (Tâm); tách nút khỏi "Nộp bài", hiện dấu hiệu 1đ–2đ–3đ, kiểm tra lại sau khi sửa (Nhật).
- Người dùng nên được hỗ trợ ở mức nào: hai tester chọn khác nhau (B và C), và cả hai đều muốn có gợi ý để so sánh.
- Kết quả có thể do thứ tự: ba option dùng cùng một bài nên tester đã biết lỗi từ lượt trước. B luôn được thử ở giữa.
- Rubric dễ hiểu hơn có làm điểm bài cao hơn so với rubric gốc không, và bài sửa theo AI có được TA chấm cao hơn không.
- Chỉ có 2 tester, chưa đủ để kết luận option nào tốt hơn.
