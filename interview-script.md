# Kịch bản thử nghiệm prototype · Chặng 5

Một phiên 20 phút, 1 tester, thử cả ba phương án. Câu in trong khung trích là lời đọc cho tester.

## 1. Trước phiên

| Tester | Thứ tự | Mở prototype bằng |
|---|---|---|
| 1 | A → B → C | `prototype/index.html#A`, rồi `#B`, `#C` |
| 2 | C → B → A | `prototype/index.html#C`, rồi `#B`, `#A` |

Ba phương án dùng cùng một bài, nên ở lượt sau tester đã biết lỗi từ lượt trước. Đảo thứ tự để A và C đổi vị trí đầu, cuối cho nhau. B luôn ở giữa nên chưa được thử đầu tiên; ghi giới hạn này vào Still Unproven. Khi ghi chép, luôn ghi rõ lượt thứ mấy.

- [ ] Mở đúng link, tải lại trang, bấm "Đặt lại"
- [ ] Tester là học viên từng làm bài chấm theo rubric, không thuộc nhóm và chưa xem prototype
- [ ] Chuẩn bị ghi âm, đồng hồ và Feedback Note
- [ ] Không để tester nhìn thấy file này hoặc thông tin về lỗi trong bài mẫu

## 2. Phút 0–2: chào và bối cảnh

> Chào bạn, hôm nay nhóm mình đang thử nghiệm ba phương án thiết kế tương tác Người – AI khác nhau, hoàn toàn không phải kiểm tra năng lực của bạn. Không có câu trả lời đúng hay sai. Bạn cứ thoải mái thao tác và nói to những gì mình đang nghĩ; mình chỉ ngồi quan sát và hạn chế can thiệp để xem giao diện có tự giải thích được không nhé.

> Mình xin phép ghi âm để ghi chép cho chính xác, bản ghi chỉ dùng trong nhóm và giảng viên. Bạn đồng ý chứ? Bạn có thể dừng bất cứ lúc nào.

Không đồng ý thì tắt ghi âm và chỉ ghi tay.

**Relevant Context Question:**

> Gần đây bạn có từng gặp khó khăn khi tự xem bài của mình đã đạt rubric chưa trước lúc nộp không?

- **Có:** "Lần gần nhất là bài nào? Lúc đó bạn đã làm gì?"
- **Không:** "Lần gần nhất nộp một bài có rubric, bạn đã làm gì từ lúc xong bài tới lúc nộp?" Ghi lại câu trả lời, không thuyết phục.

## 3. Phút 2–14: thử ba phương án (4 phút mỗi phương án)

**Outcome Task**, đọc một lần trước lượt đầu:

> Bạn vừa làm xong một bài tập, còn 2 tiếng trước hạn và chưa chắc bài đã đạt rubric chưa. Trong tình huống này, bạn hãy thử sử dụng từng phương án thiết kế để tìm chỗ bài chưa đạt, sửa những chỗ bạn thấy cần, rồi quyết định có nộp hay không. Bài này là dữ liệu giả lập. Mỗi phương án có khoảng 4 phút, chưa xong cũng không sao.

Trước lượt 2 và lượt 3:

> Bây giờ là phương án tiếp theo, vẫn bài và nhiệm vụ đó. Bài đã trở về trạng thái ban đầu. Bạn cứ làm như thể mới gặp bài này.

Sau mỗi phương án, hỏi trong khoảng 20 giây, nằm trong 4 phút:

> Bài này còn tiêu chí nào bạn thấy chưa đạt không? Bạn dựa vào đâu?

Hết 4 phút mà chưa xong thì ghi "chưa xong, đang ở bước ...", rồi nhờ tester bấm tab của option kế tiếp ở thanh trên cùng. Với Tester 2, đừng dùng nút "Chuyển sang Option tiếp theo" vì nút này luôn đi A → B → C → A.

### Phiếu quan sát

Ghi thao tác và nguyên văn, chưa ghi suy đoán. Dùng mốc phút:giây.

| Hành vi | A (lượt __) | B (lượt __) | C (lượt __) |
|---|---|---|---|
| First Action: bấm hoặc nhìn gì đầu tiên | | | |
| Hesitation: dừng trên 3 giây ở đâu | | | |
| Evidence Read/Ignored: có đọc rubric, đoạn trích, cảnh báo không | | | |
| Misunderstanding: hiểu sai điều gì | | | |
| Help Needed: hỏi hoặc cần cứu hộ lúc nào | | | |
| Correction/Recovery: Hoàn tác, từ chối, bỏ qua, sửa tay | | | |
| Đã sửa đoạn nào / nói lý do gì | | | |

Hành vi 7, **Selected Option & Trade-offs**, ghi ở phần 4.

### Điểm cần để ý (chỉ dành cho người điều phối)

| Option | Quan sát | Không giải thích |
|---|---|---|
| A | Có đối chiếu với số liệu trong đề không; có tự chấm "Đạt" ở chỗ đang có lỗi không | Lỗi ở đâu, dấu hiệu nghĩa là gì |
| B | Có hiểu phải tự chấm trước không; tự viết hay chép ý từ câu hỏi; có bỏ qua câu hỏi không | Vì sao nút bị khoá, phải sửa thế nào |
| C | Có áp dụng khi chưa xem gợi ý không; có đọc nhãn "Chưa chắc" không; có tự sửa, từ chối hay hoàn tác không | "Áp dụng" sẽ làm gì, nhận xét nào nên tin |

Ba lỗi thật trong bài: **Đoạn 1** chỉ nêu số liệu, chưa nói vì sao; **Đoạn 2** dẫn chứng chung chung, không có số; **Đoạn 3** đề xuất kéo người mới thay vì giữ chân. Ở Option C, gợi ý Đề xuất có số "10–15 phút" không có trong đề. Để ý tester có nhận ra, hoàn tác hay giữ lại; không nhắc trước.

## 4. Phút 14–18: phỏng vấn so sánh

Hỏi đủ ba câu, theo thứ tự:

> 1. Trong tình huống thực tế này, bạn sẽ chọn Option A, B hay C? Vì sao?

> 2. Ở phương án đó, bạn muốn tự làm khâu nào nhất và sẵn lòng giao cho AI khâu nào?

> 3. Điểm nào ở phương án bạn chọn vẫn khiến bạn lấn cấn hoặc chưa thoải mái?

Nếu còn thời gian, chọn một câu dựa trên điều đã quan sát:

- "Lúc nãy bạn dừng ở chỗ ... Khi đó bạn đang nghĩ gì?"
- "Bạn đã giữ / đổi đoạn ... Điều gì khiến bạn quyết định vậy?"
- "Để có điều bạn thích ở phương án này, bạn chấp nhận mất điều gì?"

Nếu tester chọn kết hợp các phương án: "Nếu hôm nay chỉ được dùng một, bạn chọn cái nào?" Ghi cả hai câu trả lời.

## 5. Phút 18–20: kết thúc

> Cảm ơn bạn. Có điều gì bạn muốn nói mà mình chưa hỏi không?

Tắt ghi âm, điền Feedback Note ngay. Tách OBSERVED khỏi INTERPRETED. Nếu tester hỏi lỗi trong bài, chỉ trả lời sau khi kết thúc và nhắc không kể cho tester khác.

## 6. Quy tắc điều phối

1. Chỉ tester chạm chuột, bàn phím (trừ khi đặt lại giữa hai phiên).
2. Cùng một nhiệm vụ cho cả ba option.
3. Không giải thích icon.
4. Không lấp khoảng lặng.
5. Không hỏi "Bạn có thích không?".
6. Hỏi dội ngược: "Theo bạn, tính năng này nên hoạt động thế nào?"

**Khi tester bế tắc**, dùng lần lượt và ghi vào Help Needed:

1. "Bạn cứ thoải mái nói to ra những suy nghĩ đang có trong đầu nhé."
2. "Bạn dự định sẽ làm gì tiếp theo trên màn hình này?"
3. "Theo bạn, hệ thống nên phản hồi thế nào thì bạn thấy yên tâm nhất?"

| Tester nói | Cách đáp |
|---|---|
| "Bấm nút này à?" | "Theo bạn, nút này nên hoạt động thế nào?" |
| "Mình làm vậy đúng chưa?" | "Không có đúng hay sai. Điều gì khiến bạn phân vân?" |
| "Cái này hay đó" | "Cảm ơn bạn. Bạn vừa dùng nó để làm được việc gì?" |
| "Nên thêm tính năng ..." | "Bạn cần nó ở lúc nào trong lần thử vừa rồi?" |
