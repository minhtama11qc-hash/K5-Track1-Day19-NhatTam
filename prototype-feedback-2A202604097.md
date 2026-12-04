# Prototype Feedback Note

**Họ tên người phỏng vấn:** Phạm Minh Tâm · 2A202604097

**Tester / Bối cảnh:** PV1 (người đã phỏng vấn ở Ngày 17). Bài dùng trong phiên thử: báo cáo giữ chân người dùng StudyFlow. 

**Thứ tự đã thử:** C → B → A

## Ghi chép hành vi thực tế

| Tiêu điểm | Ghi chép hành vi thực tế (Fact-First) |
|---|---|
| First Action: bấm/nhìn vào đâu đầu tiên? | **C (lượt 1):** đọc đề, sau đó bấm "Nộp bài".<br>**B (lượt 2):** tự chấm lần lượt Không chắc, Chưa đạt, Không chắc, sau đó bấm "Kiểm tra cùng AI".<br>**A (lượt 3):** mở checklist ngay khi vào trang. |
| Hesitation: chỗ nào lúng túng, hiểu lầm? | Không ghi nhận lúng túng hoặc câu hỏi nào ở cả ba option. |
| Evidence Checking: có xem nguồn / cảnh báo không? | **C:** xem gợi ý trước khi áp dụng, so với bài ban đầu, có để ý nhãn cảnh báo ("Chưa chắc" hoặc "có thể sai").<br>**B:** đọc kỹ câu hỏi của AI.<br>**A:** có đối chiếu với số liệu trong đề. |
| Control & Recovery: dùng nút nào để sửa khi chưa ưng? | **C:** áp dụng 3/3, từ chối 0/3, tự sửa 0/3, không dùng Hoàn tác, rồi bấm "Nộp bản đã cập nhật".<br>**B:** sửa tay 3/3 đoạn theo gợi ý của AI, rồi bấm "Nộp bài".<br>**A:** sửa 3/3 đoạn. |
| Selected Option | **Option B.** Lời tester (theo ghi chép): "Option B bắt tôi phải sửa tay hơi mất thời gian tuy nhiên nó giúp tôi hiểu [rubric] hơn và biết mình đang trả lời chung chung hoặc sai ở TC nào" |
| Trade-offs: sẵn sàng hy sinh gì để chọn phương án này? | Chấp nhận mất thời gian sửa tay để hiểu rubric và biết mình sai ở tiêu chí nào.<br>Không chọn **C**: "giúp tôi làm bài nhanh hơn nhưng hầu như tôi không đọc kỹ lại sau khi AI đưa ra câu trả lời, lười suy nghĩ".<br>Không chọn **A** khi vội: "đưa ra checklist nhưng cũng không khác gì các tiêu chí của rubric cả, tôi không có câu trả lời để so sánh".<br>Khâu muốn tự làm: xác nhận nộp bài. Giao cho AI: đưa ra gợi ý câu trả lời. Còn lấn cấn: không. |
| Counter-evidence: điều gì bất ngờ, đi ngược kỳ vọng của nhóm? | Người phỏng vấn nghĩ PV1 sẽ chọn C, nên hơi bất ngờ khi PV1 chọn B (bổ sung sau phiên, khi viết bài học). Đối chiếu lại với kỳ vọng của nhóm, có thêm một điểm ngược: nhóm làm A để rubric cụ thể hơn, nhưng tester thấy checklist "không khác gì các tiêu chí của rubric". |

## 4 tầng nhận thức

1. **OBSERVED** (nguyên văn / thao tác, không suy đoán):
   - C: xem gợi ý, áp dụng cả 3, không tự sửa hay từ chối mục nào.
   - B: tự chấm 1 Chưa đạt, 2 Không chắc; đọc kỹ câu hỏi rồi sửa tay cả 3 đoạn.
   - A: mở checklist ngay, đối chiếu với đề và sửa cả 3 đoạn.
   - Chọn B, dù nói B "hơi mất thời gian".
2. **INTERPRETED** (nhóm suy đoán nguyên nhân, cần duyệt):
   - Việc tự chấm và tự sửa ở B có thể giúp tester thấy rõ lỗi theo từng tiêu chí. Cách giải thích khác: tester đã thấy bản gợi ý ở C nên sửa B và A dễ hơn.
   - Ở C, tester có xem và so sánh gợi ý nhưng sau đó nói hầu như không đọc kỹ lại. Có thể xem gợi ý chưa đồng nghĩa với kiểm tra kỹ.
   - Ở A, tester có thể thiếu một mẫu để so sánh. Cách giải thích khác: checklist viết chưa đủ cụ thể.
3. **DECIDED — NEXT CHANGE** (đề xuất nháp, nhóm chưa chốt): Ở Option B, cho sửa đoạn ngay dưới câu hỏi của AI và hiện bản cũ cạnh bản đang sửa, để giảm thời gian sửa tay mà người dùng vẫn tự sửa. Căn cứ: tester chọn B nhưng thấy sửa tay mất thời gian.
   - **Next Change chung của nhóm (chọn từ các đề xuất):** Ở Option C, thay nhãn "Khá chắc / Chưa chắc" bằng nguồn của từng số liệu trong gợi ý: "Có trong đề" kèm câu trích, hoặc "AI thêm, không có trong đề".
4. **STILL UNPROVEN** (chưa đủ dữ liệu sau 1 người thử):
   - Kết quả ở B và A có thể do nhớ gợi ý từ lượt C, vì cả ba dùng cùng một bài.
   - Gợi ý Đề xuất ở C có số "10–15 phút" không có trong đề. Tester áp dụng cả 3 gợi ý và không hoàn tác; chưa rõ tester không nhận ra số này hay nhận ra mà vẫn chấp nhận.
   - Tester nói hiểu rubric hơn khi dùng B, nhưng phiên này chưa kiểm tra tester có tự áp dụng được cho bài khác không.
   - Tester muốn AI đưa ra gợi ý câu trả lời, nhưng B chỉ đặt câu hỏi và C mới viết sẵn gợi ý. Chưa rõ câu hỏi như ở B đã đủ là "gợi ý" với tester chưa.
   - Chưa rõ tester có còn chọn B khi đang vội không.
