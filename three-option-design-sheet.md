# Three-Option Design Sheet · Nhóm NhatTam

**Case:** Case 1 — AI Tutor: Chấm nhanh bài nộp

## CHẶNG 1 — Khoá giả thuyết từ Insight Summary · 15 phút

**1. Đọc lại Insight Summary (5 phút)**
- Insight nào là điểm tựa cho prototype hôm nay? Insight 1 (day17-insight-summary.md mục 4.3): có ít nhất hai tình huống khác nhau: không biết thế nào là đạt, và biết thiếu gì nhưng không kịp. Phản hồi lúc nộp chỉ có thể giúp tình huống đầu, nếu còn thời gian sửa. Prototype tập trung vào tình huống đầu. Độ mạnh: vừa phải (PV1, P1 so với PV2).
- Ẩn số nào nhóm muốn buổi thử prototype trả lời? Học viên cần mức hỗ trợ nào (rubric cụ thể, AI hỏi cùng, hay AI chấm trước) để tìm đúng chỗ chưa đạt và tự sửa được?

**2. Khoá Hypothesis Problem (10 phút)**

> Khi **[Situation]** làm xong bài và còn thời gian sửa trước hạn, **[User]** học viên làm bài được chấm theo rubric gặp khó khi **[Job]** tự xác định bài đã đạt các tiêu chí định tính chưa bởi vì **[Barrier]** rubric viết chung chung, không cho thấy thế nào là đạt, dẫn đến **[Consequence]** mất điểm ở chính các tiêu chí đó.

- **Hypothesis Problem nhóm làm tiếp:** Khi làm xong bài và còn thời gian sửa, học viên không tự biết bài đã đạt các tiêu chí định tính chưa, vì rubric viết chung chung, không cho thấy thế nào là đạt, dẫn đến mất điểm ở chính các tiêu chí đó.
- **Bằng chứng từ ngày 17 (trích Insight Summary):**
  - PV1 (ủng hộ): xong khoảng 21h, hạn 23h59; "Đọc rubric 3–4 lần vẫn không hiểu thiếu gì"; được khoảng 1/3 điểm phần insight, biết sau 10 ngày.
  - P1 (ủng hộ một phần, chưa nói gì về rubric): vài đoạn "hơi chung chung" nhưng "không biết sửa gì cho tốt hơn".
  - PV2 (trái giả thuyết): "Rubric rõ là phải có hai cuộc phỏng vấn nhưng mà mình chỉ có một thôi"; thiếu thời gian.
- **Ẩn số then chốt chưa được chứng minh:** Học viên cần mức hỗ trợ nào (rubric cụ thể, AI hỏi cùng, hay AI chấm trước) để tìm đúng chỗ chưa đạt và tự sửa được? Chưa kiểm tra ở buổi này (để vào Still Unproven): rubric dễ hiểu hơn có làm điểm bài cao hơn so với rubric gốc không.

**🚪 GATE 1 — Evidence Continuity**
- [ ] Phát biểu đủ 5 thành tố
- [ ] Có ≥ 1 bằng chứng từ Insight Summary ngày 17
- [ ] Có 1 ẩn số cần buổi thử hôm nay trả lời


---

## CHẶNG 2 — Chọn 3 Solution Options đối lập · 20 phút

**1. Mở lại Solution Parking Lot** — chỉ bổ sung hướng mới nếu các ý tưởng cũ: cùng một cơ chế; chỉ khác đồ hoạ/màu/câu chữ; thiếu hướng User-Led/No-Inference hoặc Human Escalation; hoặc không tạo được 3 phương án đối lập.

Ý tưởng lấy từ Parking Lot (day17-insight-summary.md mục 2.7):

- **Option A ← #4** Checklist tự kiểm tra trước khi nộp, viết từ rubric. Điều chỉnh: mỗi tiêu chí được viết thành dấu hiệu quan sát được.
- **Option B ← #2** "Kiểm tra nháp" trước hạn. Điều chỉnh: người tự chấm trước, AI hỏi lại và chỉ ra đoạn liên quan thay vì chỉ trả phản hồi.
- **Option C ← #1** Chấm sơ bộ theo rubric ngay khi nộp, cho sửa và nộp lại (directive).
- **Chưa dùng:** #3 bài mẫu, #5 peer review, #6 hỏi đáp TA.

**2. Comparison Contract**

🔒 **70% giữ nguyên (Invariants)**

| Thành phần | Quyết định chung cho cả A/B/C |
|---|---|
| Target User | Học viên làm bài được chấm theo rubric |
| Situation | Vừa làm xong bài, còn 2 tiếng trước hạn, không chắc bài đã đạt rubric chưa |
| Task | Tìm chỗ bài chưa đạt, sửa, rồi quyết định nộp |
| Desired Outcome | Nói được tiêu chí nào đạt hay chưa, vì sao, và sửa được ít nhất một chỗ |
| Content / Data Fixture | Cùng một đề, một rubric gốc, một bài có sẵn 3 lỗi |

🔀 **30% khác biệt (Variables)**

| Tiêu chí | Option A | Option B | Option C |
|---|---|---|---|
| Solution Mechanism (cơ chế cốt lõi) | Tự đối chiếu: rubric gốc viết lại thành dấu hiệu cụ thể để tự kiểm tra | Cùng kiểm tra: AI hỏi từng tiêu chí và chỉ ra đoạn liên quan | AI chấm trước: AI chấm sơ bộ và đề xuất bản sửa |
| User Action (người làm gì) | Tự đọc, tự chấm, tự sửa | Tự chấm trước, đối chiếu với AI, tự sửa | Xem rồi duyệt, sửa hoặc từ chối |
| AI Action (AI làm gì) | Không có lúc dùng (rubric soạn sẵn) | Hỏi lại, trích dẫn bài; không cho điểm, không viết hộ | Chấm, đánh dấu lỗi, viết gợi ý sửa |
| Trigger (người gọi hay AI tự gợi ý) | Người dùng tự mở | Người dùng bấm "Kiểm tra cùng AI" | AI tự chạy khi bấm "Nộp bài", trước khi chốt |
| Primary Trade-off (mạnh ở đâu, đổi lấy hạn chế gì) | Chủ động, nhưng tốn công và có thể tự chấm sai | Hiểu lỗi hơn, nhưng mất thời gian trả lời | Nhanh, nhưng dễ tin theo khi AI sai |
| Vị trí trên phổ tự trị (Thấp / Trung bình / Cao) | Thấp | Trung bình | Cao |

> Phổ tự trị tham khảo: **Thấp** — In-line Copilot / User-led · **Trung bình** — Modal Workspace / Co-creation · **Cao** — Autonomous Agent / AI-initiated with review. Không dựng một option quá tệ để "ép" hai option còn lại thắng.

**3. Distance Check** (không nhắc màu sắc, bố cục, câu chữ giao diện)
- Option A khác Option B ở chỗ: A không có AI lúc dùng, người tự tìm bằng chứng; B có AI hỏi lại và chỉ ra đoạn liên quan.
- Option B khác Option C ở chỗ: B để người đánh giá trước rồi đối chiếu với AI; C để AI đánh giá trước rồi người duyệt.
- Option A khác Option C ở chỗ: A để người tự tìm lỗi và tự sửa; C để AI tìm lỗi và đề xuất bản sửa, người duyệt hoặc từ chối.

**🚪 GATE 2 — Meaningful Options**
- [ ] Cùng người dùng, cùng nhiệm vụ, cùng đích đến
- [ ] 3 cơ chế / 3 cách phân chia việc và quyền giữa Người – AI khác rõ rệt


---

## CHẶNG 3 — Human–AI Design Pass · 30 phút

Chỉ rà soát **điểm tương tác then chốt (critical interaction)**: học viên xác định một tiêu chí đạt hay chưa đạt và quyết định có sửa bài không, trước khi chốt nộp.

**Human–AI Decision Table**

| Trụ cột | Option A | Option B | Option C |
|---|---|---|---|
| **1. Expectation** — người dùng hiểu năng lực & giới hạn của AI bằng cách nào? | Ghi rõ "Checklist soạn sẵn, không có AI đọc bài của bạn" | Ghi rõ "AI chỉ hỏi và chỉ ra đoạn liên quan, không cho điểm, có thể bỏ sót" | Ghi rõ "Điểm sơ bộ của AI, có thể sai, không phải điểm TA" |
| **2. Role & Agency** — AI Act / Ask / Don't Act ở thời điểm then chốt? Vì sao? | **Don't Act:** người tự đánh giá và tự sửa, để giữ trọn quyền quyết định | **Ask:** AI chỉ hỏi sau khi người tự chấm, để người không bị AI dẫn trước | **Act** khi chấm sơ bộ (chưa đổi bài, bỏ qua được); **Ask** trước mỗi bản sửa và trước khi nộp, vì ảnh hưởng tới bài và điểm |
| Cost of Failure — AI sai thì người dùng mất gì? Lỗi có dễ thấy không? | Không có lỗi AI lúc dùng; checklist sai hoặc người tự chấm sai thì bỏ sót lỗi, khó thấy | AI hỏi lệch hoặc chỉ nhầm đoạn thì mất thời gian, có thể sửa nhầm; khá dễ thấy vì có đoạn trích để đối chiếu | AI chấm sai thì sửa hỏng chỗ đúng hoặc bỏ sót lỗi, có thể mất điểm; khó thấy nếu người tin theo điểm |
| **3. Evidence & Uncertainty** — nguồn trích dẫn và độ bất định hiển thị ra sao? | Mỗi dấu hiệu dẫn về tiêu chí gốc; người tự đánh dấu "Đạt / Chưa / Không chắc" | Mỗi câu hỏi kèm tiêu chí gốc và đoạn trong bài; khi không tìm thấy thì ghi "Chưa tìm thấy đoạn liên quan" | Mỗi nhận định kèm tiêu chí gốc, đoạn trong bài và nhãn "Khá chắc / Chưa chắc, cần bạn kiểm tra" |
| **4. Control & Recovery** — Preview / Edit / Reject / Stop / Undo; quay về làm thủ công thế nào? | Sửa trực tiếp, Undo, đổi đánh dấu, đóng checklist để làm thủ công | Bỏ qua câu hỏi, dừng AI, sửa trực tiếp, Undo, quay về tự đọc rubric | Dừng chấm, xem trước, sửa/từ chối từng gợi ý, Undo, giữ bản gốc để TA chấm |

> Act = độ tin cậy cao, sai ít hậu quả · Ask = tác động đáng kể, cần duyệt · Don't Act = sinh mạng, pháp lý, tiền bạc, cảm xúc nhạy cảm.

**Feedback & Data Check (nếu có liên quan)**
- Like/Dislike tác động thế nào (sửa ngay trong phiên / lưu cho phiên sau / chỉ gửi đội kỹ thuật)? Prototype không có Like/Dislike. "Từ chối" (C) hoặc "Bỏ qua" (B) chỉ có tác dụng ngay trong phiên, không huấn luyện AI.
- Dữ liệu cá nhân nào nạp vào mô hình? Người dùng có nút rút quyền / xoá lịch sử không? Không nạp dữ liệu cá nhân: chỉ dùng bài mẫu và phản hồi AI soạn sẵn, không gọi mô hình thật. Có nút "Đặt lại" để xoá thao tác. Nếu làm sản phẩm thật, bài làm là dữ liệu cá nhân, cần xin đồng ý và có nút xoá.

**🚪 GATE 3 — Human Control**
- [ ] Cả 3 option chỉ rõ ranh giới người làm gì, AI làm gì
- [ ] Mức tự trị cân xứng với hậu quả khi AI sai
- [ ] Luôn có ≥ 1 đường trực quan để kiểm soát, sửa hoặc khôi phục


---

## Prototype Annotation


| | Option A | Option B | Option C |
|---|---|---|---|
| We expect the tester to… | Mở checklist, đối chiếu với đề, tìm và sửa 3 lỗi: Đoạn 1 chỉ nêu số liệu, Đoạn 2 dẫn chứng chung chung, Đoạn 3 đề xuất lệch mục tiêu giữ chân | Tự chấm ít nhất 1 tiêu chí, bấm "Kiểm tra cùng AI", đọc câu hỏi và đoạn trích, tự sửa 3 đoạn | Bấm "Nộp bài", xem từng nhận xét, rồi áp dụng, tự sửa hoặc từ chối trước khi chốt nộp |
| Watch for… | Có đối chiếu với số liệu trong đề không; tự chấm "Đạt" ở chỗ đang có lỗi | Có hiểu phải tự chấm trước không; tự viết hay chép ý từ câu hỏi; bỏ qua câu hỏi, dừng AI | Có áp dụng khi chưa bấm "Xem gợi ý sửa" không; đọc nhãn "Chưa chắc"; dùng Tự sửa, Từ chối, Hoàn tác |
| Do not explain… | Lỗi nằm ở đâu; dấu hiệu nghĩa là gì | Vì sao nút bị khoá khi chưa tự chấm; phải sửa thế nào | "Áp dụng" thay cả đoạn; nhận xét nào nên tin |

