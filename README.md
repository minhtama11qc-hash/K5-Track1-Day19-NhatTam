# K5-Track1-Day17-NhatTam

Lab ngày 17 · Product Discovery: tìm và xác nhận pain point.
Danh sách thành viên: xem [TEAM.md](TEAM.md).

> Mọi nội dung dưới đây là **hypothesis**, chưa phải fact về user. Ba cuộc phỏng vấn trong lab chưa đủ để kết luận đã validated.

---

## 1. Case đã chọn

- **Case:** Case 1 — AI Tutor: Chấm nhanh bài nộp
- **Solution directive (nguyên văn):** Trên trang học có AI Tutor ở cột bên cạnh. Khi học viên bấm "Nộp bài", AI Tutor dùng bài làm, đề bài và rubric của giảng viên để chấm sơ bộ theo từng tiêu chí, đánh dấu chỗ chưa đạt, gợi ý cách sửa, rồi cho học viên chọn sửa và nộp lại hoặc giữ bản đã nộp để TA chấm.
- **Diễn đạt lại thành capability trung tính:** Giúp học viên biết bài của mình đã đáp ứng yêu cầu của đề đến đâu và còn thiếu gì, **trước khi** kết quả được chốt, để họ còn kịp sửa.

| Thành phần | Solution đã mô tả |
|---|---|
| Trigger | Học viên bấm "Nộp bài" |
| Input | Bài làm, đề bài và rubric của giảng viên |
| AI action | Chấm sơ bộ và chỉ ra chỗ chưa đạt |
| Output | Điểm sơ bộ theo từng tiêu chí, chỗ cần sửa và gợi ý sửa |
| User control | Học viên chọn sửa và nộp lại, hoặc giữ bản đã nộp để TA chấm |

Người phù hợp để phỏng vấn: học viên vừa nộp một bài tập mà không chắc mình làm đúng yêu cầu.

---

## 2. Problem Hypothesis Brief (kết quả Chặng 1)

> Chuỗi: Solution → Change → Actor → Situation & Job → Pain → Evidence. Mọi nội dung dưới đây là **hypothesis**, chưa phải fact về user.

### 2.1. Solution — gỡ solution khỏi hình thức cụ thể

**Solution directive (nguyên văn):** Trên trang học có AI Tutor ở cột bên cạnh. Khi học viên bấm "Nộp bài", AI Tutor dùng bài làm, đề bài và rubric của giảng viên để: (1) chấm sơ bộ theo từng tiêu chí của rubric; (2) đánh dấu những chỗ chưa đạt ngay trong bài; (3) gợi ý cách sửa cho từng chỗ; (4) cho học viên chọn sửa rồi nộp lại, hoặc giữ bản đã nộp để TA chấm.

**Phần đang mô tả giao diện / feature / công nghệ:** "AI Tutor", "cột bên cạnh", nút "Nộp bài", "chấm sơ bộ", "đánh dấu ngay trong bài".

**Capability trung tính:** Giúp học viên biết bài của mình đã đáp ứng yêu cầu của đề đến đâu và còn thiếu gì, **trước khi** kết quả được chốt, để họ còn kịp sửa.

**Giả định ngầm của directive:** phản hồi phải đến đúng lúc bấm nộp, phải do AI tạo ra, và phải ở dạng điểm theo rubric. Cả ba đều chưa chắc là cách duy nhất.

### 2.2. Change — chuỗi thay đổi được kỳ vọng

Solution → học viên thấy chỗ chưa đạt so với yêu cầu trước khi TA chấm → học viên chọn sửa và nộp lại → bài nộp chính thức đáp ứng yêu cầu tốt hơn → **Outcome:** học viên ít mất điểm vì hiểu sai đề và hiểu yêu cầu rõ hơn.

Các thay đổi được kỳ vọng:
1. **Biết:** học viên hiểu được bài mình đang thiếu gì so với yêu cầu (hiện tại chỉ biết khi có điểm).
2. **Làm:** học viên chủ động sửa trước khi chốt, thay vì giữ nguyên bản đã nộp.
3. **Trạng thái:** ít bài nộp sai hoặc thiếu yêu cầu; TA ít phải lặp lại cùng một nhận xét.

- **Output team tạo ra:** điểm sơ bộ, chỗ đánh dấu, gợi ý sửa.
- **Outcome team chỉ ảnh hưởng được:** học viên có sửa không, sửa có hiểu không, điểm cuối có tốt hơn không.
- **Nếu user không đổi hành vi** (giữ bản cũ, hoặc chỉ sửa máy móc theo gợi ý để "qua rubric"), solution vẫn tạo output nhưng không tạo outcome học tập.

### 2.3. Actor — các nhóm người liên quan

| Actor | Họ đang làm gì? | Pain hoặc hậu quả có thể có | Họ hưởng lợi thế nào? |
|---|---|---|---|
| Học viên | Làm và nộp bài có rubric, thường sát hạn | Không chắc bài đúng yêu cầu; mất điểm vì hiểu sai đề; chờ phản hồi lâu | Biết sớm để sửa, nộp yên tâm hơn |
| TA | Chấm bài theo rubric, trả nhận xét | Chấm nhiều bài lỗi lặp lại; phải giải thích rubric nhiều lần | Ít bài lạc đề, chấm nhanh hơn (nhưng có thể bị chất vấn khi điểm AI khác điểm TA) |
| Giảng viên | Viết đề và rubric | Rubric chưa rõ khiến nhiều học viên hiểu sai | Biết tiêu chí nào hay gây hiểu nhầm |
| Ban tổ chức khoá học | Theo dõi tỷ lệ hoàn thành, chất lượng bài | Học viên nản, bỏ dở | Hưởng lợi gián tiếp |

**Actor nhóm chọn để điều tra trước:** học viên vừa nộp một bài có rubric mà không chắc mình làm đúng yêu cầu.

**Vì sao chọn nhánh này:** đây là người dùng trực tiếp và cũng là người phải đổi hành vi (chọn sửa) thì outcome mới xảy ra. Nhánh TA để sau, vì pain của TA chỉ được giải quyết nếu học viên thật sự sửa bài.

### 2.4. Situation & Job

Tình huống bắt đầu: làm xong bài, sắp tới hạn nộp
→ User muốn: nộp một bài đúng và đủ những gì đề yêu cầu
→ Hiện tại họ làm: tự đọc lại đề và rubric, hỏi bạn cùng nhóm hoặc nhóm chat, có người nhờ ChatGPT xem thử, hoặc cứ nộp rồi chờ TA chấm
→ Điểm bắt đầu vướng mắc: không tự xác định được bài mình đã "đạt" từng tiêu chí hay chưa, và không ai trả lời kịp trước hạn

**Mô tả Situation & Job:** Khi vừa làm xong một bài có rubric và sắp tới hạn nộp, học viên đang cố nộp một bài đáp ứng đúng yêu cầu của đề bằng cách tự đọc lại đề, rubric và hỏi bạn bè.

**JTBD Hypothesis:** Khi tôi vừa làm xong bài và sắp tới hạn nộp, tôi muốn biết bài mình đã đáp ứng đúng những gì đề yêu cầu chưa, để có thể nộp mà yên tâm và không mất điểm vì hiểu sai đề.

### 2.5. Pain — hai cách giải thích cạnh tranh

**Pain Hypothesis A:** Khi vừa làm xong bài và sắp tới hạn nộp, học viên gặp khó khăn trong việc tự đánh giá bài mình đã đạt yêu cầu chưa vì đề và rubric viết chung chung, không có ví dụ thế nào là "đạt", dẫn đến nộp bài thiếu hoặc lệch yêu cầu và chỉ phát hiện ra khi nhận điểm, lúc đã quá muộn để sửa.

**Pain Hypothesis B — cách giải thích cạnh tranh:** Khi sắp tới hạn nộp, học viên gặp khó khăn trong việc hoàn thành một bài đạt yêu cầu vì thiếu thời gian (làm sát hạn, bận việc khác), chứ không phải vì không hiểu yêu cầu, dẫn đến nộp một bản mà chính họ biết là chưa tốt.

> Nếu B đúng, việc báo chỗ chưa đạt ngay khi nộp gần như không giúp gì: học viên đã biết bài mình thiếu gì, cái thiếu là thời gian để sửa.

**Giả thuyết nhóm chọn để điều tra trước:** A

**Lý do chọn:** directive đang đặt cược toàn bộ vào A. Nếu A sai thì solution sai hướng ngay từ gốc, nên cần kiểm tra A trước, đồng thời nghe tín hiệu của B trong cùng buổi phỏng vấn.

### 2.6. Evidence — điều cần tìm trước khi viết câu hỏi

| Cần kiểm tra | Evidence làm nhóm tin hơn | Evidence làm nhóm nghi ngờ hoặc bác bỏ |
|---|---|---|
| Situation có thật | Kể được một bài cụ thể gần đây đã nộp mà không chắc đúng yêu cầu | Không nhớ được lần nào cụ thể, chỉ nói chung "thỉnh thoảng" |
| Pain có ý nghĩa | Từng mất điểm hoặc phải làm lại vì hiểu sai đề; kể lại với cảm xúc lo, bực | Chỉ cần qua môn, không quan tâm điểm; nói "sai thì thôi" |
| Workaround tồn tại | Đã đọc lại rubric nhiều lần, hỏi bạn, hỏi TA, nhờ ChatGPT xem thử; tốn công sức | Không làm gì để kiểm tra, cứ nộp |
| Consequence tồn tại | Bị trừ điểm vì thiếu hoặc lệch yêu cầu; phải nộp lại; nhận nhận xét kiểu "chưa đúng yêu cầu" | Hiếm khi bị trừ điểm vì lý do này |
| Pattern có lặp | Xảy ra ở nhiều bài và nhiều người | Chỉ một lần, do một bài đề đặc biệt mơ hồ |
| Phân biệt A và B | Không biết bài mình thiếu gì cho tới khi có điểm | Biết rõ bài mình thiếu gì nhưng không kịp làm (nghiêng về B) |

### 2.7. Chốt Problem Hypothesis và park solution

**Problem Hypothesis nhóm mang sang Chặng 2:** Khi vừa làm xong bài và sắp tới hạn nộp, học viên không tự đánh giá được bài mình đã đạt yêu cầu của đề hay chưa vì đề và rubric thiếu cụ thể, nên họ nộp bài thiếu hoặc lệch yêu cầu và chỉ biết khi đã quá muộn để sửa.

**Điều gì phải đúng để giả thuyết đứng vững:**
- Học viên thường xuyên nộp bài trong trạng thái không chắc đúng yêu cầu.
- Nguyên nhân chính là không tự đánh giá được theo yêu cầu, không phải thiếu thời gian.
- Có hậu quả thật (mất điểm, phải làm lại) và học viên đã từng cố tìm cách kiểm tra trước khi nộp.

**Điều gì có thể khiến nhóm sửa hoặc bác bỏ giả thuyết:**
- Phần lớn người được phỏng vấn biết rõ bài mình thiếu gì nhưng không đủ thời gian (chuyển sang B).
- Không ai kể được hậu quả cụ thể từ việc hiểu sai đề.
- Học viên đã có cách kiểm tra đủ tốt và hài lòng (hỏi bạn, hỏi TA, dùng ChatGPT).

**Solution Parking Lot:**

| # | Hướng giải quyết có thể có | AI / Không sử dụng AI |
|---|---|---|
| 1 | Chấm sơ bộ theo rubric ngay khi nộp, cho sửa và nộp lại (directive) | AI |
| 2 | "Kiểm tra nháp" trước hạn: gửi bản nháp để nhận phản hồi, không tính là bài nộp | AI |
| 3 | Bài mẫu đạt / chưa đạt kèm chú thích theo từng tiêu chí rubric | Không AI |
| 4 | Checklist tự kiểm tra trước khi bấm nộp, viết từ rubric | Không AI |
| 5 | Peer review chéo trong nhóm theo rubric trước hạn | Không AI |
| 6 | Giờ hỏi đáp TA / kênh hỏi đề trước deadline | Không AI |

---

## 3. Conversation Guide (phiên bản cuối, đã sửa sau phỏng vấn)

> Bản này đã sửa sau ba lượt phỏng vấn: PV1, PV2 (Tâm) và P1 (Nhật). Ghi chép nằm trong [interview/](interview/). Các chỗ sửa được liệt kê ở mục 3.8.

### 3.1 Big 3: ba điều quan trọng nhất cần học

| # | Điều cần học | Evidence cần tìm | Điều gì khiến nhóm xem lại giả thuyết? |
|---|---|---|---|
| 1 | Tình huống "nộp bài mà không chắc đúng yêu cầu" có thật và lặp lại không? | Kể được một bài cụ thể gần đây (môn gì, đề gì, nộp lúc nào) mà lúc nộp không chắc đúng yêu cầu; kể thêm được lần khác trước đó | Không nhớ được lần cụ thể nào, chỉ nói chung "thỉnh thoảng"; hoặc chỉ xảy ra với một đề đặc biệt mơ hồ |
| 2 | Nguyên nhân là không tự đánh giá được theo yêu cầu (A) hay thiếu thời gian (B)? | Lúc nộp không biết bài thiếu gì, chỉ phát hiện khi có điểm/nhận xét; nói được tiêu chí nào trong đề/rubric khó hiểu | Lúc nộp đã biết rõ bài thiếu gì nhưng không kịp làm; làm sát hạn vì bận việc khác → nghiêng về B |
| 3 | Học viên đã cố kiểm tra trước khi nộp chưa, tốn gì, và hậu quả khi sai là gì? | Workaround cụ thể (đọc lại rubric, hỏi bạn/TA, nhờ ChatGPT) kèm công sức bỏ ra; từng bị trừ điểm, phải nộp lại, nhận nhận xét "chưa đúng yêu cầu" | Không làm gì để kiểm tra, cứ nộp; không có hậu quả đáng kể; hoặc workaround hiện tại đã đủ tốt và họ hài lòng |

### 3.2 Tiêu chí tuyển người phỏng vấn

**Phải có:**
- Đang là học viên (đại học hoặc khoá học online/offline) có làm bài tập được chấm theo rubric hoặc tiêu chí do giảng viên đưa ra.
- Đã nộp ít nhất một bài như vậy trong **khoảng 1 tháng gần đây**, để còn nhớ chi tiết.
- Có ít nhất một lần nộp bài mà không chắc mình đã làm đúng yêu cầu của đề.
- **Đã nhận điểm hoặc nhận xét** của bài đó, để kể được hậu quả thật. Nếu bài gần nhất chưa có điểm thì hỏi về bài gần nhất **đã có** điểm.

**Ưu tiên:**
- Đa dạng: ít nhất một người hay làm sát hạn và một người thường làm sớm, để phân biệt A và B.

**Loại:**
- Người trong team, TA hoặc giảng viên của chính khoá học (dễ thiên vị, hoặc là actor khác).
- Người chưa từng làm bài có rubric.
- Người biết trước về ý tưởng AI Tutor.

**Câu hỏi sàng lọc nhanh:** "Trong tháng vừa rồi bạn có nộp bài tập nào được chấm theo tiêu chí hoặc rubric không? Lúc nộp bạn có chắc bài mình làm đúng yêu cầu không?"

### 3.3 Câu mở đầu

(Nói mục đích học hỏi, không nhắc solution, không nói "bọn mình muốn xin feedback về tính năng".)

"Chào bạn, cảm ơn bạn dành khoảng 20 phút. Nhóm mình đang tìm hiểu cách các bạn học viên làm và nộp bài tập, đặc biệt là đoạn từ lúc làm xong tới lúc nhận điểm. Không có câu trả lời đúng hay sai, mình chỉ muốn nghe chuyện thật đã xảy ra với bạn. Mình xin phép **ghi âm** để ghi chép cho chính xác, bản ghi chỉ dùng trong nhóm và giảng viên. Bạn đồng ý cho mình ghi âm chứ?"

(Bật ghi âm **trước** khi nói câu này, để lời đồng ý có trong bản ghi.)

### 3.4 Story opener

"Kể mình nghe về lần gần nhất bạn nộp một bài tập có rubric hoặc tiêu chí chấm, từ lúc bạn làm xong cho tới lúc bấm nộp nhé. Đó là bài gì, và lúc đó tình hình thế nào?"

### 3.5 Big 3 Questions

| # | Điều cần học | Câu hỏi sẽ dùng |
|---|---|---|
| 1 | Tình huống có thật và lặp lại không | "Lúc bấm nộp bài đó, bạn thấy bài mình thế nào so với yêu cầu của đề?" → "Trước bài đó, lần gần nhất bạn cũng nộp trong trạng thái như vậy là khi nào? Đó là bài gì?" (Nếu user nói "bài nào cũng vậy" thì anchor ngay vào một bài cụ thể.) |
| 2 | Nguyên nhân A hay B (**bắt buộc hỏi cả hai vế**) | "Bạn bắt đầu làm và làm xong bài đó lúc nào, so với hạn nộp?" → "Ngay lúc nộp, bạn có biết bài mình còn thiếu hoặc chưa ổn ở chỗ nào không?" → Nếu biết: "Điều gì khiến bạn vẫn nộp như vậy?" · Nếu không: "Bạn phát hiện ra lúc nào, bằng cách nào?" → "Tiêu chí nào trong rubric làm bạn phân vân? Nó được viết thế nào?" |
| 3 | Workaround và hậu quả | "Từ lúc làm xong tới lúc bấm nộp, bạn đã làm gì với bài?" → "Việc đó mất bao lâu, có giúp được không?" (Nếu user có nhắc tới AI, ChatGPT hay bạn bè thì hỏi tiếp: "Bạn hỏi cụ thể thế nào? Câu trả lời ra sao? Bạn có sửa theo không? Sau đó bạn còn lo điều gì?") → "Sau khi có điểm hoặc nhận xét, chuyện gì xảy ra với bài đó? Sau đó bạn làm gì khác đi?" (Nếu bài chưa có điểm thì chuyển sang bài gần nhất đã có điểm, không để user trả lời theo kiểu "thường thì…".) |

### 3.6 Probe bank (chỉ dùng khi cần đào sâu)

- "Lúc đó chuyện gì xảy ra tiếp theo?"
- "Bạn đã làm gì?"
- "Vì sao bạn chọn cách đó?"
- "Phần nào khó nhất?"
- "Bạn đã thử cách nào khác chưa?"
- "Việc đó kéo theo hậu quả gì?"
- "Lần gần nhất trước đó là khi nào?"
- "Trong đề hoặc rubric, cụ thể câu/tiêu chí nào làm bạn phân vân?"
- "Bạn có còn giữ đề, rubric hoặc nhận xét của TA không? Mình xem cùng được không?"
- "Lúc đó bạn cảm thấy thế nào?"
- "Lúc bấm nộp, điều làm bạn lo nhất là nội dung bài hay thao tác nộp?" (tách pain về nội dung khỏi pain về công cụ nộp bài)

### 3.7 Ba phản xạ khi data bắt đầu lệch

| User đưa ra | Phản xạ | Cách quay lại evidence |
|---|---|---|
| Lời khen ("ý tưởng hay đó", "có AI chấm trước thì tiện quá") | Deflect | Cảm ơn ngắn rồi quay lại việc họ đang làm hiện tại: "Cảm ơn bạn! Còn ở bài gần nhất, trước khi nộp bạn đã kiểm tra bằng cách nào?" |
| Câu chung chung hoặc lời hứa tương lai ("mình hay bị vậy", "có thì chắc chắn mình dùng") | Anchor | "Lần gần nhất chuyện đó xảy ra là khi nào? Kể mình nghe bài đó nhé." |
| Ý tưởng hoặc feature request ("giá mà có ai chấm thử trước", "giá mà có bài mẫu") | Dig | "Điều đó giúp bạn làm được gì? Hiện tại bạn xử lý ra sao? Lần gần nhất bạn cần nó là khi nào?" |

### 3.8 Thay đổi so với bản trước phỏng vấn

| Chỗ sửa | Bản cũ | Bản mới | Vì sao sửa (dựa trên lượt phỏng vấn nào) |
|---|---|---|---|
| 3.5 · câu hỏi 1 | "Lúc bấm nộp, bạn thấy **chắc chắn tới đâu**…" (bản thực tế đã hỏi: "lần gần nhất bạn nộp bài **chưa chắc** đúng yêu cầu") | "Lúc bấm nộp, bạn thấy bài mình **thế nào** so với yêu cầu?" | **PV2:** câu hỏi mặc định là user "không chắc", trong khi PV2 biết rõ mình thiếu gì. Câu hỏi dẫn dắt về phía giả thuyết A. |
| 3.5 · câu hỏi 2 | Hỏi "đã biết thiếu gì chưa" trước, hỏi thời gian làm bài sau, không bắt buộc | Hỏi thời gian bắt đầu và làm xong **trước**, sau đó bắt buộc hỏi "lúc nộp đã biết thiếu gì chưa", và phân nhánh theo câu trả lời | **PV1 và PV2:** hai câu này là cặp câu tách được A và B rõ nhất. PV1 còn khoảng 3 tiếng nhưng không biết sửa chỗ nào (A). PV2 còn 9 phút và biết rõ chỗ thiếu (B). |
| 3.5 · câu hỏi 2 | Không hỏi về cách viết của tiêu chí | Thêm: "Tiêu chí nào làm bạn phân vân? Nó được viết thế nào?" | **PV1 so với PV2:** tiêu chí định tính ("insight có chiều sâu") gây khó, tiêu chí định lượng ("hai cuộc phỏng vấn") thì không. Cần kiểm tra xem pain A có phụ thuộc vào loại tiêu chí không. |
| 3.5 · câu hỏi 3 | "Bạn đã làm gì **để kiểm tra**…" | "Từ lúc làm xong tới lúc bấm nộp, bạn đã làm gì với bài?" | **PV2:** câu cũ mặc định là user có kiểm tra, nên user trả lời phòng thủ ("mình chỉ cần nộp bài thôi chứ kiểm tra gì nữa?"). |
| 3.5 · câu hỏi 3 | Không có probe riêng về AI hay bạn bè | Thêm probe: hỏi cụ thể thế nào, câu trả lời ra sao, có sửa theo không | **PV1:** user nhắc tới việc dùng AI nhưng interviewer không đào tiếp, nên mất evidence về một workaround gần nhất với solution. **P1:** user đã nhờ AI rà một lượt nhưng "vẫn hơi lấn cấn". Cần hỏi rõ AI đã nói gì và vì sao vẫn chưa yên tâm, vì đây là evidence trực tiếp về việc solution AI có đủ không. |
| 3.5 · câu hỏi 1 | "Lần gần nhất trước đó…" | Thêm "Đó là bài gì?" và nhắc anchor khi user trả lời chung chung | **PV1:** user trả lời "hầu như bài nào cũng vậy", là câu chung chung chưa được anchor vào một bài cụ thể. **PV2:** buổi kết thúc mà chưa hỏi lần trước đó. |
| 3.3 · câu mở đầu | Xin phép ghi âm nằm trong câu mở đầu | Bật ghi âm **trước**, rồi hỏi rõ "Bạn đồng ý cho mình ghi âm chứ?" | **PV1 và PV2:** trong bản ghi chỉ có câu "mình có thể hỏi bạn một số câu hỏi", chưa có lời đồng ý ghi âm. **P1:** Nhật xin phép trước khi ghi âm, nhóm dùng cách này làm mẫu. |
| 3.2 · tiêu chí tuyển | "Đã nhận điểm hoặc nhận xét" chỉ là ưu tiên | Chuyển thành **bắt buộc**. Nếu bài gần nhất chưa có điểm thì hỏi bài gần nhất đã có điểm | **P1:** user vừa nộp bài hôm qua nên chưa có kết quả, phần hậu quả chỉ trả lời chung ("thường 3–4 ngày mới có nhận xét"), không có evidence cụ thể. |
| 3.6 · probe bank | Không có câu nào tách pain về nội dung khỏi pain về thao tác nộp | Thêm: "Lúc bấm nộp, điều làm bạn lo nhất là nội dung bài hay thao tác nộp?" | **P1:** user non-tech, nói "phiền nhất thì chắc là thao tác kỹ thuật trên GitHub". Đây là pain mới nằm ngoài giả thuyết, cần tách riêng để không lẫn với pain A. |
| 3.7 · phản xạ Dig | Ví dụ chỉ có "giá mà có ai chấm thử trước" | Thêm ví dụ "giá mà có bài mẫu" | **P1:** "giá mà có một bài mẫu cơ bản… để tự soi lại". **PV1:** về sau đã xin bài mẫu khoá trước. Cần dig xem bài mẫu giúp được việc gì, thay vì ghi nhận như một feature request. |

**Kết quả sơ bộ (vẫn là hypothesis):**
- **PV1 và P1 ủng hộ giả thuyết A:** cả hai còn thời gian nhưng không biết sửa chỗ nào. Ở PV1 là tiêu chí "insight có chiều sâu", ở P1 là "vài đoạn hơi chung chung".
- **PV2 ủng hộ giả thuyết B:** user biết rõ bài thiếu gì, cái thiếu là thời gian.
- **Tín hiệu đáng chú ý:** cả PV1 và P1 đều đã dùng AI để kiểm tra bài mà vẫn chưa yên tâm, và cả hai đều tìm tới **bài mẫu** (hướng #3 trong Solution Parking Lot, không dùng AI).
- **Hướng cần kiểm tra tiếp:**
  - Pain A có thể chỉ xuất hiện với tiêu chí định tính, mơ hồ, và khi user còn thời gian để sửa.
  - Vì sao phản hồi từ AI chưa đủ để user yên tâm.

Ba lượt phỏng vấn vẫn chưa đủ để kết luận là validated.

---

## 4. Insight Summary (kết quả Chặng 4)

> Phần này là diễn giải của nhóm, dựa trên ghi chép trong [interview/](interview/). Mọi kết luận vẫn là **hypothesis**.

### 4.1 Evidence được dùng

| Lượt | Tình huống | Giới hạn |
|---|---|---|
| PV1 (Tâm) | Báo cáo môn Phân tích dữ liệu, đã có điểm. Người phỏng vấn xác nhận là phỏng vấn thật | Khoảng 2 phút; chưa hỏi sâu về AI; "bài nào cũng vậy" chưa gắn với bài cụ thể |
| PV2 (Tâm) | Bài tuần 4 khoá Product, đã có điểm. Người phỏng vấn xác nhận là phỏng vấn thật | Khoảng 1 phút 17 giây; chưa hỏi lần trước đó; có câu hỏi dẫn dắt |
| P1 (Nhật) | Bài phân tích sản phẩm nộp trên GitHub hôm trước | Chưa có điểm nên chưa có hậu quả cụ thể; chưa hỏi thời gian còn lại trước hạn |

### 4.2 Điều nghe được (facts)

| Chủ đề | PV1 | PV2 | P1 |
|---|---|---|---|
| Thời gian | Xong khoảng 21h, hạn 23h59 | Bắt đầu 21h, nộp 23h50, hạn 23h59 | Chưa biết |
| Biết bài thiếu gì? | "Đọc rubric 3–4 lần vẫn không hiểu thiếu gì" | "Rubric rõ là phải có hai cuộc phỏng vấn nhưng mà mình chỉ có một thôi" | Thấy vài đoạn "hơi chung chung" nhưng "không biết sửa gì cho tốt hơn" |
| Tiêu chí liên quan | "Insight có chiều sâu" | Hai cuộc phỏng vấn | Chưa biết |
| Đã làm gì trước khi nộp | Đọc lại rubric, nhắn nhóm chat hoặc dùng AI | Không kiểm tra, nộp bản thiếu | Dò đề, Preview, kiểm tra repo Public, nhờ AI rà mà "vẫn hơi lấn cấn" |
| Hậu quả | Khoảng 1/3 điểm phần insight, biết sau 10 ngày, "hơi bực" | Bị trừ đúng phần thiếu, "không bất ngờ lắm" | Chưa có điểm |
| Điều khác | Về sau xin xem bài mẫu khoá trước | "Nộp thiếu hơn là nộp muộn bị không điểm" | "Phiền nhất thì chắc là thao tác kỹ thuật trên GitHub"; "giá mà có một bài mẫu cơ bản" |

### 4.3 Insight (diễn giải của nhóm)

| # | Insight | Dựa trên | Cách giải thích khác | Độ mạnh |
|---|---|---|---|---|
| 1 | Có ít nhất hai tình huống khác nhau: không biết thế nào là đạt, và biết thiếu gì nhưng không kịp. Phản hồi lúc nộp chỉ có thể giúp tình huống đầu, nếu còn thời gian sửa | PV1, P1 so với PV2 | P1 cũng có thể thiếu thời gian, vì chưa hỏi | Vừa phải |
| 2 | Khó khăn có thể gắn với tiêu chí định tính hơn là định lượng | PV1 ("có chiều sâu") so với PV2 ("hai cuộc phỏng vấn") | Khác biệt do thời gian hoặc do người | Yếu: mỗi loại 1 người |
| 3 | Học viên có thể cần một chuẩn cụ thể để tự đối chiếu | PV1 đã xin bài mẫu; P1 mong có bài mẫu | P1 mới là mong muốn, chưa phải hành vi | Vừa phải |
| 4 | Nhờ AI rà chưa chắc đã đủ để yên tâm | P1 nhờ AI rà mà vẫn lấn cấn | Cách hỏi chưa cụ thể, hoặc lo về thao tác. PV1 có nhắc AI nhưng chưa hỏi kết quả | Yếu: 1 người |
| 5 | Thao tác nộp là nguồn lo riêng, nằm ngoài giả thuyết | P1 | Chỉ gặp ở người non-tech hoặc lớp dùng GitHub | Yếu: 1 người |

### 4.4 Tác động tới Problem Hypothesis

| Điều phải đúng (mục 2.7) | Trạng thái | Còn thiếu |
|---|---|---|
| Thường xuyên nộp bài khi không chắc đúng yêu cầu | Có một lần cụ thể ở PV1 và P1; PV2 thì không | Một lần cụ thể thứ hai của cùng một người |
| Nguyên nhân là không tự đánh giá được, không phải thiếu thời gian | PV1 ủng hộ A; PV2 ủng hộ B; P1 nghiêng về A | Thời gian còn lại của P1; thêm người làm sớm và làm sát hạn |
| Có hậu quả thật và đã cố kiểm tra | PV1 có cả hai; P1 có workaround, chưa có hậu quả; PV2 có hậu quả nhưng không kiểm tra | Bài đã có điểm ở nhiều người hơn |
| Đề và rubric thiếu cụ thể | PV1 ủng hộ; PV2 ngược lại | Xem trực tiếp đề, rubric và nhận xét |

**Problem Hypothesis sửa lại để kiểm tra tiếp:** Khi làm xong một bài có tiêu chí định tính và vẫn còn thời gian trước hạn, học viên không biết thế nào là đạt hoặc phải sửa gì, nên đã kiểm tra nhiều cách mà vẫn nộp khi chưa yên tâm, có trường hợp mất điểm và chỉ biết khi đã quá muộn để sửa.

### 4.5 Quyết định và bước tiếp theo

- **Quyết định:** thu hẹp giả thuyết A như trên và giữ B là giả thuyết cạnh tranh. Chưa kết luận validated và chưa chọn solution.
- **Với solution directive:** phản hồi đúng lúc bấm nộp khó giúp được trường hợp như PV2; P1 đã dùng AI mà vẫn lấn cấn. Bài mẫu (hướng #3 trong Solution Parking Lot) đáng kiểm tra tiếp.
- **Phỏng vấn tiếp:** người đã nhận điểm, gồm cả người làm sớm và người làm sát hạn, dùng guide ở mục 3. Hỏi rõ AI đã trả lời gì và bài mẫu giúp được việc gì.
- **Giả thuyết cần sửa hoặc bác bỏ nếu:** phần lớn biết rõ cách sửa nhưng thiếu thời gian; tiêu chí định lượng cũng gây khó tương tự; không ai khác kể được hậu quả cụ thể; hoặc nỗi lo chủ yếu là thao tác nộp.

---

## 5. Practice Reflection

### Phạm Minh Tâm · 2A202604097

1. **Câu hỏi nào đã giúp user kể một tình huống cụ thể?**
   - Câu "Lần gần nhất bạn nộp bài… là bao giờ?" kéo được cả hai user về một bài có thật: PV1 kể bài báo cáo môn Phân tích dữ liệu tuần trước, PV2 kể bài tuần 4 khoá Product.
   - Câu hỏi hạn nộp lúc nào, làm xong lúc nào cho ra fact cụ thể: PV1 còn gần 3 tiếng trước hạn, PV2 nộp lúc 23h50 khi hạn là 23h59.
   - Câu "Lúc nộp bạn đã biết thiếu gì chưa?" là câu giá trị nhất. Hai user trả lời ngược nhau (PV1: "đọc rubric 3–4 lần vẫn không hiểu thiếu gì", PV2: "rubric rõ là phải có hai cuộc phỏng vấn mà mình chỉ có một"), và chính câu này tách được giả thuyết A với B.
   - Câu "Kết quả bài đó ra sao?" lấy được hậu quả thật: PV1 được khoảng 1/3 điểm phần insight và 10 ngày sau mới có điểm, PV2 bị trừ đúng phần còn thiếu.

2. **Chỗ nào mình cần làm tốt hơn ở lần phỏng vấn thật?**
   - **Xin phép ghi âm rõ ràng** và bật ghi âm trước khi hỏi. Trong cả hai bản ghi mình chỉ hỏi "có thể hỏi một số câu hỏi không".
   - **Bỏ câu hỏi dẫn dắt.** Câu "nộp bài **chưa chắc** đúng yêu cầu" và câu "đã làm gì **để kiểm tra**" mặc định sẵn câu trả lời. Ở PV2, user phản ứng hơi phòng thủ ("mình chỉ cần nộp bài thôi chứ kiểm tra gì nữa?").
   - **Mỗi lượt chỉ hỏi một câu.** Mình gộp "bài là gì, hạn lúc nào, làm lúc nào" vào một lượt, và có lúc chen ngang khi user đang kể.
   - **Đào sâu khi user nhắc tới workaround.** PV1 có nói "mình dùng AI" nhưng mình không hỏi tiếp, nên mất evidence về workaround gần nhất với solution.
   - **Anchor câu chung chung.** PV1 nói "hầu như bài nào cũng vậy" mà mình không hỏi lại một bài cụ thể. PV2 thì mình kết thúc quá sớm (khoảng 1 phút 17 giây), chưa hỏi lần trước đó có giống vậy không.

3. **Sau khi phỏng vấn, nhóm đã sửa Conversation Guide ở đâu và vì sao?**
   - Chi tiết từng chỗ sửa nằm ở mục 3.8. Các ý chính:
     - Đổi câu hỏi 1 và 3 sang cách hỏi trung tính, để không dẫn dắt về phía giả thuyết A (rút ra từ PV2).
     - Đưa câu hỏi về thời gian làm bài lên trước, và bắt buộc hỏi "lúc nộp đã biết thiếu gì chưa", vì đây là cặp câu tách A và B rõ nhất (rút ra từ PV1 và PV2).
     - Thêm câu hỏi về cách viết của tiêu chí, vì tiêu chí định tính ("có chiều sâu") gây khó, còn tiêu chí định lượng ("hai cuộc phỏng vấn") thì không.
     - Thêm probe đào sâu về việc dùng AI hoặc hỏi bạn bè, và câu xin phép ghi âm rõ ràng ở phần mở đầu.

### Chu Văn Nhật · 2A202603848

1. Câu hỏi nào đã giúp user kể một tình huống cụ thể? Câu 2 ("Trước khi bấm nộp bài bạn có tự kiểm tra lại không?") — giúp bạn ấy kể rõ các bước đã làm trước khi nộp bài.
2. Chỗ nào mình cần làm tốt hơn ở lần phỏng vấn thật? Mình chưa hỏi đào sâu thêm khi bạn ấy chia sẻ và cách hỏi còn chưa được lưu loát.
3. Sau khi phỏng vấn, nhóm đã sửa Conversation Guide ở đâu và vì sao? Từ buổi của mình (P1), nhóm sửa 4 chỗ (chi tiết ở mục 3.8):
   - **Tiêu chí tuyển (3.2):** bắt buộc người được phỏng vấn phải đã có điểm hoặc nhận xét. Bạn mình phỏng vấn mới nộp bài hôm qua nên phần hậu quả chỉ trả lời chung chung ("thường 3–4 ngày mới có nhận xét").
   - **Probe về AI (3.5):** thêm câu "AI đã nói gì, sau đó bạn còn lo điều gì?". Bạn ấy đã nhờ AI rà bài mà "vẫn hơi lấn cấn", nhưng mình chưa hỏi tiếp vì sao.
   - **Probe bank (3.6):** thêm câu hỏi tách "lo về nội dung" khỏi "lo về thao tác nộp". Bạn ấy nói phiền nhất là thao tác trên GitHub, đây là pain mới nằm ngoài giả thuyết.
   - **Phản xạ Dig (3.7):** thêm ví dụ "giá mà có bài mẫu", để lần sau hỏi tiếp bài mẫu giúp được gì thay vì chỉ ghi nhận như một mong muốn.

---

## 6. AI Support Log

| Ai dùng | Công cụ AI | AI đã giúp gì | Điểm sai / hời hợt | Nhóm đã tự sửa thế nào |
|---|---|---|---|---|
| Chu Văn Nhật | Antigravity | Giải thích đề bài Lab 17 dễ hiểu, rút gọn và rà soát câu hỏi phỏng vấn theo The Mom Test, sắp xếp ghi chép phỏng vấn theo đúng bảng Facts/Diễn giải từ băng ghi âm thật | Gợi ý ban đầu có câu hỏi giả định ("Nếu có thêm thời gian...") và bộ câu hỏi dài hơn thời lượng 10–15 phút | Bỏ câu giả định, lọc còn 5 câu cốt lõi, tự đi phỏng vấn và tự nghe lại ghi âm để viết Reflection |
| Phạm Minh Tâm | Claude Code, Whisper | Chuyển ghi âm PV1, PV2 sang chữ; viết nháp Conversation Guide, ghi chép phỏng vấn và Reflection; tổng hợp chỗ sửa guide ở mục 3.8 | Whisper nhận sai nhiều từ ("rubik", "lột bài"); bản nháp Reflection là AI viết, chưa phải cảm nhận thật | Nghe lại ghi âm để đối chiếu transcript, chỉ giữ lời user có trong ghi âm; tự đọc và sửa Reflection theo lời của mình |

(Không dùng AI để tạo hoặc làm sạch evidence; lời user phải tách khỏi diễn giải của nhóm.)
