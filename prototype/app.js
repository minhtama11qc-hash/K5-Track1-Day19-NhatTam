// ============================================================
// Lab Ngày 19 — 3 Micro-prototypes (A / B / C) · Nhóm NhatTam
// 70% Common Context & Data Fixture | 30% Divergent Human-AI Mechanism
// ============================================================

const INITIAL_ESSAY = {
  p1: "Trong tháng 10, tỷ lệ người dùng quay lại StudyFlow sau tuần đầu tiên giảm từ 62% xuống còn 31%. Đây là mức giảm đáng chú ý và cần được ưu tiên cải thiện trong thời gian tới.",
  p2: "Nhiều người dùng phản hồi rằng ứng dụng hơi khó học và họ thường hay quên lịch học vào buổi tối nên dần bỏ ngang.",
  p3: "Nhóm đề xuất làm lại giao diện ứng dụng cho đẹp mắt hơn và tăng ngân sách chạy quảng cáo trên mạng xã hội để thu hút thêm người dùng mới."
};

// Shared rubric data + observable signs (A), co-check prompts (B), pre-grade suggestions (C)
const CRITERIA = [
  {
    id: "tc1",
    section: "p1",
    name: "TC1 · Insight có chiều sâu (4đ)",
    rubricOrigin: "Rubric gốc: Insight có chiều sâu (4 điểm)",
    levels: [
      "1đ: Chỉ nêu lại số liệu bề mặt (mô tả chuyện gì xảy ra).",
      "2–3đ: Giải thích được VÌ SAO hiện tượng xảy ra (nối số liệu với nguyên nhân hành vi).",
      "4đ: Chỉ ra nguyên nhân cốt lõi có ảnh hưởng lớn nhất để dẫn tới hành động."
    ],
    aiQuestion: "Đoạn 1 hiện nêu tỷ lệ quay lại giảm từ 62% xuống 31%, nhưng chưa giải thích VÌ SAO người dùng bỏ học sau tuần đầu. Dựa trên đề bài (bài đầu >45 phút, quên giờ học tối), bạn muốn bổ sung nguyên nhân nào?",
    aiScore: "1.5 / 4đ",
    aiConfidence: "certain",
    aiConfidenceLabel: "Khá chắc",
    aiFinding: "Mới dừng ở mức mô tả số liệu (62% → 31%), chưa chỉ ra nguyên nhân gốc khiến người dùng rời bỏ.",
    aiSuggestion: "Trong tháng 10, tỷ lệ quay lại StudyFlow sau tuần đầu giảm mạnh từ 62% xuống 31%. Nguyên nhân chính không nằm ở nhu cầu học mà do rào cản trải nghiệm ban đầu: bài học đầu tiên quá dài (>45 phút) khiến người mới dễ nản trước khi kịp tạo thói quen."
  },
  {
    id: "tc2",
    section: "p2",
    name: "TC2 · Dẫn chứng rõ ràng, cụ thể (3đ)",
    rubricOrigin: "Rubric gốc: Dẫn chứng rõ ràng, cụ thể (3 điểm)",
    levels: [
      "1đ: Nói chung chung ('nhiều người', 'thường hay') không có nguồn/số liệu.",
      "2đ: Có trích số liệu hoặc mẫu khảo sát cụ thể từ đề bài.",
      "3đ: Nối trực tiếp số liệu khảo sát với từng nguyên nhân đã nêu."
    ],
    aiQuestion: "Cụm từ 'nhiều người dùng phản hồi' ở Đoạn 2 còn khá chung chung. Bạn có thể dẫn trực tiếp con số cụ thể từ khảo sát 120 sinh viên trong đề bài (68% và 54%) để làm rõ ý này không?",
    aiScore: "1.0 / 3đ",
    aiConfidence: "uncertain",
    aiConfidenceLabel: "Chưa chắc, cần bạn kiểm tra",
    aiFinding: "Có nhắc tới cảm nhận người dùng nhưng thiếu số liệu định lượng; AI không chắc bạn có cố tình rút gọn hay bỏ sót dữ liệu khảo sát.",
    aiSuggestion: "Theo khảo sát 120 sinh viên, có tới 68% người bỏ học vì bài đầu tiên quá dài (>45 phút) và 54% cho biết họ quên giờ học vào buổi tối."
  },
  {
    id: "tc3",
    section: "p3",
    name: "TC3 · Đề xuất khả thi, bám sát nguyên nhân (3đ)",
    rubricOrigin: "Rubric gốc: Đề xuất khả thi, bám sát nguyên nhân (3 điểm)",
    levels: [
      "1đ: Đề xuất chung chung hoặc lệch mục tiêu đề bài.",
      "2đ: Đề xuất bám đúng một nguyên nhân đã phân tích.",
      "3đ: Đề xuất cụ thể, làm được ngay, giải quyết trực tiếp cả nguyên nhân chính lẫn rào cản thói quen."
    ],
    aiQuestion: "Đề bài hỏi cách 'giữ chân người dùng hiện tại', nhưng Đoạn 3 lại đề xuất 'chạy quảng cáo kéo người mới' và 'làm đẹp giao diện'. Bạn thấy đề xuất này đã giải quyết trực tiếp lý do 'bài dài >45 phút' và 'quên giờ học' chưa?",
    aiScore: "0.5 / 3đ",
    aiConfidence: "certain",
    aiConfidenceLabel: "Khá chắc",
    aiFinding: "Đề xuất chạy quảng cáo kéo người mới bị lệch mục tiêu giữ chân (retention) và chưa nối với 2 nguyên nhân từ khảo sát.",
    aiSuggestion: "Nhóm đề xuất: (1) Chia nhỏ bài học tuần đầu thành các chặng 10–15 phút để giảm tỷ lệ bỏ dở (68%); (2) Thêm nhắc lịch học tự chọn vào khung giờ tối người dùng cài sẵn để giảm tình trạng quên học (54%)."
  }
];

// Application State
const state = {
  option: "A",
  essay: { ...INITIAL_ESSAY },
  undoStack: [],

  // Option A state
  aOpen: false,
  aMarks: { tc1: null, tc2: null, tc3: null }, // 'pass' | 'fail' | 'unsure'

  // Option B state
  bSelfMarks: { tc1: null, tc2: null, tc3: null },
  bAiActive: false,
  bSkipped: { tc1: false, tc2: false, tc3: false },

  // Option C state
  cReviewOpen: false,
  cStopped: false,
  cDecisions: { tc1: "pending", tc2: "pending", tc3: "pending" }, // 'pending' | 'applied' | 'rejected'
  cPreviewOpen: { tc1: false, tc2: false, tc3: false },

  // Result view
  submitted: false,
  submitMode: ""
};

// DOM refs
const elWorkspace = document.getElementById("workspace-view");
const elResult = document.getElementById("result-view");
const elRightPane = document.getElementById("right-pane");
const elBtnUndo = document.getElementById("btn-undo");
const elEditStatus = document.getElementById("edit-status");
const elBtnSubmit = document.getElementById("btn-primary-submit");
const elSubmitHelper = document.getElementById("submit-helper-text");
const elToast = document.getElementById("toast");

const inputs = {
  p1: document.getElementById("input-p1"),
  p2: document.getElementById("input-p2"),
  p3: document.getElementById("input-p3")
};

const blocks = {
  p1: document.getElementById("block-p1"),
  p2: document.getElementById("block-p2"),
  p3: document.getElementById("block-p3")
};

const tags = {
  p1: document.getElementById("tag-p1"),
  p2: document.getElementById("tag-p2"),
  p3: document.getElementById("tag-p3")
};

// ============================================================
// Helpers
// ============================================================
function showToast(msg) {
  elToast.textContent = msg;
  elToast.classList.remove("hidden");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => elToast.classList.add("hidden"), 2600);
}

function pushUndo(label) {
  state.undoStack.push({
    essay: { ...state.essay },
    cDecisions: { ...state.cDecisions },
    label
  });
  if (state.undoStack.length > 30) state.undoStack.shift();
  updateUndoButton();
}

function performUndo() {
  if (state.undoStack.length === 0) return;
  const prev = state.undoStack.pop();
  state.essay = { ...prev.essay };
  state.cDecisions = { ...prev.cDecisions };
  syncTextareas();
  updateEditBadge();
  updateUndoButton();
  renderRightPane();
  showToast("Đã hoàn tác: " + (prev.label || "thao tác gần nhất"));
}

function updateUndoButton() {
  elBtnUndo.disabled = state.undoStack.length === 0;
}

function countEditedSections() {
  let c = 0;
  for (const k of ["p1", "p2", "p3"]) {
    if (state.essay[k].trim() !== INITIAL_ESSAY[k].trim()) c++;
  }
  return c;
}

function updateEditBadge() {
  const edited = countEditedSections();
  if (edited === 0) {
    elEditStatus.textContent = "Chưa chỉnh sửa";
    elEditStatus.classList.remove("edited");
  } else {
    elEditStatus.textContent = `Đã sửa ${edited}/3 đoạn`;
    elEditStatus.classList.add("edited");
  }
}

function syncTextareas() {
  for (const k of ["p1", "p2", "p3"]) {
    inputs[k].value = state.essay[k];
  }
}

function clearHighlights() {
  for (const k of ["p1", "p2", "p3"]) {
    blocks[k].classList.remove("highlight-focus", "highlight-warn", "highlight-success");
    tags[k].textContent = "";
    tags[k].style.color = "";
  }
}

function highlightSection(sectionKey, type = "focus", tagText = "") {
  clearHighlights();
  const cls = type === "warn" ? "highlight-warn" : type === "success" ? "highlight-success" : "highlight-focus";
  blocks[sectionKey].classList.add(cls);
  if (tagText) {
    tags[sectionKey].textContent = tagText;
    tags[sectionKey].style.color = type === "warn" ? "#b45309" : type === "success" ? "#15803d" : "#2563eb";
  }
  blocks[sectionKey].scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function focusEditor(sectionKey) {
  highlightSection(sectionKey, "focus", "Đang chỉnh sửa");
  inputs[sectionKey].focus();
}

function getExcerpt(sectionKey) {
  const txt = state.essay[sectionKey].trim();
  if (!txt) return null;
  return txt.length > 135 ? txt.slice(0, 135) + "…" : txt;
}

// ============================================================
// Option Rendering (30% Divergent Mechanisms)
// ============================================================
function renderRightPane() {
  if (state.option === "A") renderOptionA();
  else if (state.option === "B") renderOptionB();
  else renderOptionC();
  updateSubmitBar();
}

function updateSubmitBar() {
  if (state.option === "C" && !state.cReviewOpen) {
    elBtnSubmit.textContent = "Nộp bài";
    elSubmitHelper.textContent = "Khi bấm Nộp bài, AI sẽ chấm sơ bộ trước khi chốt gửi cho TA.";
  } else if (state.option === "C" && state.cReviewOpen) {
    elBtnSubmit.textContent = "Xác nhận nộp bản hiện tại";
    elSubmitHelper.textContent = "Bạn có thể áp dụng/từ chối từng gợi ý hoặc giữ bản gốc để TA chấm.";
  } else {
    elBtnSubmit.textContent = "Nộp bài";
    elSubmitHelper.textContent = "Kiểm tra kỹ trước khi chốt nộp cho TA chấm.";
  }
}

// ---------- OPTION A: User-led Checklist (No AI at runtime) ----------
function renderOptionA() {
  if (!state.aOpen) {
    elRightPane.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h3>Option A · Checklist tự kiểm tra</h3>
          <span class="badge badge-score">Tự trị AI: Thấp</span>
        </div>
        <div class="card-body">
          <div class="expectation-banner expectation-neutral">
            <span>ℹ️</span>
            <div><strong>Không có AI đọc bài của bạn.</strong> Checklist được biên soạn sẵn từ rubric để bạn tự đối chiếu và giữ trọn quyền quyết định.</div>
          </div>
          <div class="empty-state">
            <strong>Bạn muốn tự rà bài theo dấu hiệu cụ thể?</strong>
            <p>Mở checklist để xem từng tiêu chí định tính được tách thành dấu hiệu quan sát được (1đ → 4đ) và tự đánh dấu bài làm của mình.</p>
            <button class="btn btn-primary" id="btn-open-a">Mở Checklist tự kiểm tra</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById("btn-open-a").onclick = () => {
      state.aOpen = true;
      renderRightPane();
    };
    return;
  }

  const cardsHtml = CRITERIA.map((c) => {
    const m = state.aMarks[c.id];
    return `
      <div class="criterion-box">
        <div class="criterion-head">
          <div>
            <div class="criterion-title">${c.name}</div>
            <div class="tiny-note" style="margin-top:2px;">${c.rubricOrigin}</div>
          </div>
          <button class="btn btn-ghost btn-sm" data-focus="${c.section}">Xem đoạn bài</button>
        </div>
        <ul class="levels-list">
          ${c.levels.map((lv) => `<li>${lv}</li>`).join("")}
        </ul>
        <div class="status-group">
          <button class="status-btn ${m === "pass" ? "selected-pass" : ""}" data-mark="${c.id}:pass">✓ Đạt</button>
          <button class="status-btn ${m === "fail" ? "selected-fail" : ""}" data-mark="${c.id}:fail">✕ Chưa đạt</button>
          <button class="status-btn ${m === "unsure" ? "selected-unsure" : ""}" data-mark="${c.id}:unsure">? Không chắc</button>
        </div>
      </div>
    `;
  }).join("");

  elRightPane.innerHTML = `
    <div class="card">
      <div class="card-header">
        <h3>Option A · Checklist tự kiểm tra</h3>
        <button class="btn btn-ghost btn-sm" id="btn-close-a">Đóng (làm thủ công)</button>
      </div>
      <div class="card-body">
        <div class="expectation-banner expectation-neutral">
          <span>ℹ️</span>
          <div><strong>Checklist soạn sẵn — không có AI đọc bài của bạn.</strong> Hãy tự đánh dấu từng tiêu chí và sửa trực tiếp ở khung bài làm bên trái.</div>
        </div>
        ${cardsHtml}
      </div>
    </div>
  `;

  document.getElementById("btn-close-a").onclick = () => {
    state.aOpen = false;
    clearHighlights();
    renderRightPane();
  };

  elRightPane.querySelectorAll("[data-focus]").forEach((btn) => {
    btn.onclick = () => focusEditor(btn.dataset.focus);
  });

  elRightPane.querySelectorAll("[data-mark]").forEach((btn) => {
    btn.onclick = () => {
      const [id, val] = btn.dataset.mark.split(":");
      state.aMarks[id] = state.aMarks[id] === val ? null : val;
      const crit = CRITERIA.find((x) => x.id === id);
      if (state.aMarks[id] === "fail") highlightSection(crit.section, "warn", "Bạn đánh dấu: Chưa đạt");
      else if (state.aMarks[id] === "pass") highlightSection(crit.section, "success", "Bạn đánh dấu: Đạt");
      else highlightSection(crit.section, "focus", "Bạn đánh dấu: Không chắc");
      renderRightPane();
    };
  });
}

// ---------- OPTION B: Co-check with AI (Medium Autonomy / Ask) ----------
function renderOptionB() {
  const selfCheckedCount = Object.values(state.bSelfMarks).filter(Boolean).length;

  const selfStepHtml = CRITERIA.map((c) => {
    const m = state.bSelfMarks[c.id];
    const skipped = state.bSkipped[c.id];
    const excerpt = getExcerpt(c.section);

    let aiBlock = "";
    if (state.bAiActive && !m) {
      aiBlock = `
        <div class="tiny-note" style="margin-top:8px;">
          <em>Hãy tự đánh dấu Đạt / Chưa đạt / Không chắc cho tiêu chí này trước để mở câu hỏi đối chiếu của AI.</em>
        </div>
      `;
    } else if (state.bAiActive && !skipped) {
      const userMarkLabel = m === "pass" ? "Bạn tự chấm: Đạt" : m === "fail" ? "Bạn tự chấm: Chưa đạt" : "Bạn tự chấm: Không chắc";
      aiBlock = `
        <div class="quote-box">
          <strong>Đoạn liên quan trong bài (${c.section.toUpperCase()}):</strong><br/>
          ${excerpt ? `“${excerpt}”` : `<em>Chưa tìm thấy đoạn liên quan trong bài làm.</em>`}
        </div>
        <div class="ai-question">
          <div style="font-size:11.5px; opacity:0.8; margin-bottom:4px;">${userMarkLabel} · AI hỏi đối chiếu (${c.rubricOrigin}):</div>
          ${c.aiQuestion}
        </div>
        <div class="action-row">
          <button class="btn btn-outline btn-sm" data-edit-b="${c.section}">✎ Sửa đoạn này</button>
          <button class="btn btn-ghost btn-sm" data-skip-b="${c.id}">Bỏ qua câu hỏi</button>
        </div>
      `;
    } else if (state.bAiActive && skipped) {
      aiBlock = `
        <div class="tiny-note">
          Đã bỏ qua câu hỏi AI cho tiêu chí này (chỉ áp dụng trong phiên hiện tại).
          <button class="btn btn-ghost btn-sm" style="margin-left:6px;" data-unskip-b="${c.id}">Hiện lại</button>
        </div>
      `;
    }

    return `
      <div class="criterion-box">
        <div class="criterion-head">
          <div class="criterion-title">${c.name}</div>
          <button class="btn btn-ghost btn-sm" data-focus-b="${c.section}">Xem bài</button>
        </div>
        <div class="status-group">
          <button class="status-btn ${m === "pass" ? "selected-pass" : ""}" data-bmark="${c.id}:pass">✓ Đạt</button>
          <button class="status-btn ${m === "fail" ? "selected-fail" : ""}" data-bmark="${c.id}:fail">✕ Chưa đạt</button>
          <button class="status-btn ${m === "unsure" ? "selected-unsure" : ""}" data-bmark="${c.id}:unsure">? Không chắc</button>
        </div>
        ${aiBlock}
      </div>
    `;
  }).join("");

  elRightPane.innerHTML = `
    <div class="card">
      <div class="card-header">
        <h3>Option B · Kiểm tra cùng AI</h3>
        ${state.bAiActive
          ? `<button class="btn btn-danger-outline btn-sm" id="btn-stop-b">Dừng AI</button>`
          : `<span class="badge badge-score">Tự trị AI: Trung bình</span>`
        }
      </div>
      <div class="card-body">
        <div class="expectation-banner expectation-ai">
          <span>💬</span>
          <div><strong>AI chỉ đặt câu hỏi và chỉ ra đoạn liên quan — không cho điểm, không viết hộ, và có thể bỏ sót.</strong> Hãy tự chấm trước ít nhất 1 tiêu chí rồi bấm kiểm tra cùng AI để không bị AI dẫn trước.</div>
        </div>

        ${selfStepHtml}

        ${!state.bAiActive ? `
          <div class="action-row" style="justify-content: space-between; align-items:center; margin-top: 12px;">
            <span class="tiny-note" style="margin:0;">Đã tự chấm: <strong>${selfCheckedCount}/3</strong> tiêu chí</span>
            <button class="btn btn-primary" id="btn-start-b" ${selfCheckedCount === 0 ? "disabled" : ""}>
              Kiểm tra cùng AI
            </button>
          </div>
        ` : `
          <div class="tiny-note">Bạn có thể bấm <strong>Dừng AI</strong> bất cứ lúc nào để quay về tự đọc rubric gốc.</div>
        `}
      </div>
    </div>
  `;

  elRightPane.querySelectorAll("[data-bmark]").forEach((btn) => {
    btn.onclick = () => {
      const [id, val] = btn.dataset.bmark.split(":");
      state.bSelfMarks[id] = state.bSelfMarks[id] === val ? null : val;
      renderRightPane();
    };
  });

  elRightPane.querySelectorAll("[data-focus-b]").forEach((btn) => {
    btn.onclick = () => highlightSection(btn.dataset.focusB, "focus", "Đoạn liên quan");
  });

  const btnStartB = document.getElementById("btn-start-b");
  if (btnStartB) {
    btnStartB.onclick = () => {
      state.bAiActive = true;
      highlightSection("p1", "focus", "AI đang đối chiếu Đoạn 1");
      renderRightPane();
      showToast("AI đã đối chiếu xong — bạn xem câu hỏi và tự quyết định sửa.");
    };
  }

  const btnStopB = document.getElementById("btn-stop-b");
  if (btnStopB) {
    btnStopB.onclick = () => {
      state.bAiActive = false;
      clearHighlights();
      renderRightPane();
      showToast("Đã dừng AI — bạn đang làm thủ công.");
    };
  }

  elRightPane.querySelectorAll("[data-edit-b]").forEach((btn) => {
    btn.onclick = () => focusEditor(btn.dataset.editB);
  });

  elRightPane.querySelectorAll("[data-skip-b]").forEach((btn) => {
    btn.onclick = () => {
      state.bSkipped[btn.dataset.skipB] = true;
      renderRightPane();
    };
  });

  elRightPane.querySelectorAll("[data-unskip-b]").forEach((btn) => {
    btn.onclick = () => {
      state.bSkipped[btn.dataset.unskipB] = false;
      renderRightPane();
    };
  });
}

// ---------- OPTION C: AI Pre-grade on Submit (High Autonomy / Act + Ask) ----------
function renderOptionC() {
  if (!state.cReviewOpen) {
    elRightPane.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h3>Option C · AI chấm sơ bộ khi nộp</h3>
          <span class="badge badge-score">Tự trị AI: Cao</span>
        </div>
        <div class="card-body">
          <div class="expectation-banner expectation-warn">
            <span>⚡</span>
            <div><strong>Điểm sơ bộ do AI ước tính — có thể sai, không phải điểm của TA.</strong> Khi bạn bấm <strong>“Nộp bài”</strong> bên trái, AI sẽ tự chấm thử và gợi ý sửa trước khi chốt nộp.</div>
          </div>
          <div class="empty-state">
            <strong>Chưa chạy chấm sơ bộ</strong>
            <p>Hãy đọc qua bài làm bên trái. Khi sẵn sàng, bấm nút <strong>“Nộp bài”</strong> ở cuối khung soạn thảo để AI chấm sơ bộ trước khi gửi cho TA.</p>
          </div>
        </div>
      </div>
    `;
    return;
  }

  const cardsHtml = CRITERIA.map((c) => {
    const dec = state.cDecisions[c.id];
    const showPreview = state.cPreviewOpen[c.id];
    const confBadge = c.aiConfidence === "certain"
      ? `<span class="badge badge-certain">${c.aiConfidenceLabel}</span>`
      : `<span class="badge badge-uncertain">⚠ ${c.aiConfidenceLabel}</span>`;
    const excerpt = getExcerpt(c.section);

    let decisionBanner = "";
    if (dec === "applied") {
      decisionBanner = `<span class="badge badge-done">✓ Đã áp dụng gợi ý (có thể Hoàn tác)</span>`;
    } else if (dec === "rejected") {
      decisionBanner = `<span class="badge badge-score">Đã từ chối gợi ý (giữ bản của bạn)</span>`;
    }

    return `
      <div class="criterion-box">
        <div class="criterion-head">
          <div>
            <div class="criterion-title">${c.name}</div>
            <div style="display:flex; gap:6px; margin-top:4px; flex-wrap:wrap;">
              <span class="badge badge-score">Ước tính AI: ${c.aiScore}</span>
              ${confBadge}
              ${decisionBanner}
            </div>
          </div>
        </div>

        <div class="quote-box">
          <strong>Nhận xét (${c.rubricOrigin}):</strong> ${c.aiFinding}<br/>
          <span style="color:#6b7280;">Đoạn bài: ${excerpt ? `“${excerpt}”` : "<em>Trống</em>"}</span>
        </div>

        ${showPreview ? `
          <div class="suggestion-preview">
            <strong>Xem trước bản AI đề xuất viết lại:</strong><br/>
            ${c.aiSuggestion}
          </div>
        ` : ""}

        <div class="action-row">
          <button class="btn btn-ghost btn-sm" data-cpreview="${c.id}">
            ${showPreview ? "Ẩn bản gợi ý" : "👁 Xem gợi ý sửa"}
          </button>
          <button class="btn btn-success btn-sm" data-capply="${c.id}" ${dec === "applied" ? "disabled" : ""}>
            Áp dụng gợi ý
          </button>
          <button class="btn btn-outline btn-sm" data-cedit="${c.section}">
            ✎ Tự sửa
          </button>
          <button class="btn btn-danger-outline btn-sm" data-creject="${c.id}" ${dec === "rejected" ? "disabled" : ""}>
            Từ chối
          </button>
        </div>
      </div>
    `;
  }).join("");

  elRightPane.innerHTML = `
    <div class="card">
      <div class="card-header">
        <h3>Kết quả chấm sơ bộ (Chưa chốt nộp)</h3>
        <button class="btn btn-ghost btn-sm" id="btn-stop-c">Đóng / Dừng chấm</button>
      </div>
      <div class="card-body">
        <div class="expectation-banner expectation-warn">
          <span>⚠️</span>
          <div><strong>${countEditedSections() > 0 ? `Đã có chỉnh sửa (${countEditedSections()}/3 đoạn) sau lần chấm sơ bộ ban đầu (3.0 / 10đ)` : `Điểm sơ bộ của AI (ước tính 3.0 / 10đ) — có thể sai, không phải điểm TA`}.</strong> AI chưa tự sửa bài của bạn. Hãy xem trước, chọn Áp dụng / Tự sửa / Từ chối từng mục, hoặc giữ bản gốc để TA chấm.</div>
        </div>

        ${cardsHtml}

        <div class="action-row" style="justify-content: space-between; margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--border);">
          <button class="btn btn-outline" id="btn-keep-original">Giữ bản gốc để TA chấm</button>
          <button class="btn btn-primary" id="btn-confirm-c">Nộp bản đã cập nhật</button>
        </div>
        <div class="tiny-note">“Từ chối” chỉ có tác dụng trong phiên này, không gửi để huấn luyện AI.</div>
      </div>
    </div>
  `;

  document.getElementById("btn-stop-c").onclick = () => {
    state.cReviewOpen = false;
    clearHighlights();
    renderRightPane();
    showToast("Đã dừng chấm sơ bộ — bạn có thể tự sửa bài thủ công.");
  };

  elRightPane.querySelectorAll("[data-cpreview]").forEach((btn) => {
    btn.onclick = () => {
      const id = btn.dataset.cpreview;
      state.cPreviewOpen[id] = !state.cPreviewOpen[id];
      const crit = CRITERIA.find((x) => x.id === id);
      highlightSection(crit.section, "warn", "AI đề xuất sửa đoạn này");
      renderRightPane();
    };
  });

  elRightPane.querySelectorAll("[data-capply]").forEach((btn) => {
    btn.onclick = () => {
      const id = btn.dataset.capply;
      const crit = CRITERIA.find((x) => x.id === id);
      pushUndo(`áp dụng gợi ý ${crit.name}`);
      state.essay[crit.section] = crit.aiSuggestion;
      state.cDecisions[id] = "applied";
      state.cPreviewOpen[id] = true;
      syncTextareas();
      updateEditBadge();
      highlightSection(crit.section, "success", "Đã áp dụng gợi ý AI");
      renderRightPane();
      showToast("Đã áp dụng gợi ý — bấm 'Hoàn tác' nếu muốn quay lại bản cũ.");
    };
  });

  elRightPane.querySelectorAll("[data-cedit]").forEach((btn) => {
    btn.onclick = () => focusEditor(btn.dataset.cedit);
  });

  elRightPane.querySelectorAll("[data-creject]").forEach((btn) => {
    btn.onclick = () => {
      const id = btn.dataset.creject;
      const crit = CRITERIA.find((x) => x.id === id);
      pushUndo(`từ chối gợi ý ${crit.name}`);
      state.cDecisions[id] = "rejected";
      highlightSection(crit.section, "focus", "Giữ nguyên bản của bạn");
      renderRightPane();
      showToast("Đã từ chối gợi ý (chỉ áp dụng trong phiên này).");
    };
  });

  document.getElementById("btn-keep-original").onclick = () => {
    state.essay = { ...INITIAL_ESSAY };
    syncTextareas();
    updateEditBadge();
    openResultView("Giữ nguyên bản gốc để TA chấm");
  };

  document.getElementById("btn-confirm-c").onclick = () => {
    openResultView("Nộp bản đã rà soát ở Option C");
  };
}

// ============================================================
// Submission & Reset
// ============================================================
function openResultView(modeLabel) {
  state.submitted = true;
  state.submitMode = modeLabel;
  elWorkspace.classList.add("hidden");
  elResult.classList.remove("hidden");

  const edited = countEditedSections();
  document.getElementById("result-title").textContent = `Đã nộp bài (${modeLabel})`;
  document.getElementById("result-subtitle").textContent =
    `Bạn vừa hoàn tất quy trình kiểm tra và quyết định nộp ở Option ${state.option}.`;

  let extraStat = "—";
  if (state.option === "A") {
    const marked = Object.values(state.aMarks).filter(Boolean).length;
    extraStat = `Tự đánh dấu ${marked}/3 tiêu chí`;
  } else if (state.option === "B") {
    extraStat = state.bAiActive ? "Đã đối chiếu cùng AI" : "Chưa bật AI";
  } else {
    const applied = Object.values(state.cDecisions).filter((v) => v === "applied").length;
    const rejected = Object.values(state.cDecisions).filter((v) => v === "rejected").length;
    extraStat = `Áp dụng ${applied} · Từ chối ${rejected}`;
  }

  document.getElementById("result-summary").innerHTML = `
    <div class="summary-stat"><span>Phương án đã thử</span><strong>Option ${state.option}</strong></div>
    <div class="summary-stat"><span>Số đoạn đã chỉnh sửa</span><strong>${edited} / 3 đoạn</strong></div>
    <div class="summary-stat"><span>Tương tác kiểm soát</span><strong>${extraStat}</strong></div>
  `;

  document.getElementById("result-essay-preview").innerHTML = `
    <p><strong>Đoạn 1:</strong> ${state.essay.p1}</p>
    <p><strong>Đoạn 2:</strong> ${state.essay.p2}</p>
    <p><strong>Đoạn 3:</strong> ${state.essay.p3}</p>
  `;
}

function resetAll(keepOption = true) {
  const opt = keepOption ? state.option : "A";
  state.option = opt;
  state.essay = { ...INITIAL_ESSAY };
  state.undoStack = [];
  state.aOpen = false;
  state.aMarks = { tc1: null, tc2: null, tc3: null };
  state.bSelfMarks = { tc1: null, tc2: null, tc3: null };
  state.bAiActive = false;
  state.bSkipped = { tc1: false, tc2: false, tc3: false };
  state.cReviewOpen = false;
  state.cStopped = false;
  state.cDecisions = { tc1: "pending", tc2: "pending", tc3: "pending" };
  state.cPreviewOpen = { tc1: false, tc2: false, tc3: false };
  state.submitted = false;

  elResult.classList.add("hidden");
  elWorkspace.classList.remove("hidden");
  syncTextareas();
  updateEditBadge();
  updateUndoButton();
  clearHighlights();
  updateTabsUI();
  renderRightPane();
}

function switchOption(newOpt, updateHash = true) {
  state.option = newOpt;
  if (updateHash && window.location.hash !== "#" + newOpt) {
    history.replaceState(null, "", "#" + newOpt);
  }
  resetAll(true);
  showToast(`Đã chuyển sang Option ${newOpt} (dữ liệu đã đặt lại để so sánh công bằng)`);
}

function getOptionFromHash() {
  const h = (window.location.hash || "").replace("#", "").toUpperCase();
  return ["A", "B", "C"].includes(h) ? h : "A";
}

window.addEventListener("hashchange", () => {
  const opt = getOptionFromHash();
  if (opt !== state.option) {
    switchOption(opt, false);
  }
});

function updateTabsUI() {
  document.querySelectorAll(".option-tab").forEach((tab) => {
    const isActive = tab.dataset.option === state.option;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
  });
}

// ============================================================
// Event Listeners
// ============================================================
document.querySelectorAll(".option-tab").forEach((tab) => {
  tab.onclick = () => {
    if (tab.dataset.option !== state.option) {
      switchOption(tab.dataset.option);
    }
  };
});

for (const k of ["p1", "p2", "p3"]) {
  let snapshotTimer = null;
  inputs[k].addEventListener("focus", () => {
    inputs[k].dataset.before = state.essay[k];
  });
  inputs[k].addEventListener("input", () => {
    if (inputs[k].dataset.before !== undefined && !snapshotTimer) {
      pushUndo(`chỉnh sửa ${k.toUpperCase()}`);
      snapshotTimer = setTimeout(() => { snapshotTimer = null; }, 1200);
    }
    state.essay[k] = inputs[k].value;
    updateEditBadge();
  });
}

elBtnUndo.onclick = performUndo;

elBtnSubmit.onclick = () => {
  if (state.option === "C" && !state.cReviewOpen) {
    state.cReviewOpen = true;
    highlightSection("p1", "warn", "AI chấm sơ bộ — cần bạn kiểm tra");
    renderRightPane();
    showToast("AI đã chấm sơ bộ xong — bài CHƯA chốt nộp, mời bạn rà soát.");
    return;
  }
  openResultView(`Nộp bài tại Option ${state.option}`);
};

document.getElementById("btn-reset").onclick = () => {
  resetAll(true);
  showToast("Đã đặt lại bài làm và trạng thái về ban đầu.");
};

document.getElementById("btn-back-edit").onclick = () => {
  state.submitted = false;
  elResult.classList.add("hidden");
  elWorkspace.classList.remove("hidden");
};

document.getElementById("btn-next-option").onclick = () => {
  const order = { A: "B", B: "C", C: "A" };
  switchOption(order[state.option]);
};

document.getElementById("btn-result-reset").onclick = () => {
  resetAll(true);
  showToast("Đã đặt lại từ đầu.");
};

// Init from URL hash (#A, #B, #C)
state.option = getOptionFromHash();
if (!window.location.hash) {
  history.replaceState(null, "", "#" + state.option);
}
syncTextareas();
updateEditBadge();
updateUndoButton();
updateTabsUI();
renderRightPane();
