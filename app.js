// 托福备战工作台交互逻辑
const STORAGE_KEY = "toefl_utokyo_workbench_v1";

let state = loadState();
let vocabFilter = "全部";
let vocabSearch = "";
let quizHideMode = false;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const defaultVocabMap = new Map(window.TOEFL_DEFAULT_DATA.vocab.map(v => [v.id, v]));
      const mergedVocab = (parsed.vocab || structuredClone(window.TOEFL_DEFAULT_DATA.vocab)).map(item => {
        const def = defaultVocabMap.get(item.id);
        if (def) {
          return {
            ...item,
            word: item.id === "v13" && item.word === "example / help" ? def.word : item.word,
            example: item.example || def.example || "",
            exampleZh: item.exampleZh || def.exampleZh || ""
          };
        }
        return item;
      });
      return {
        mocks: parsed.mocks || structuredClone(window.TOEFL_DEFAULT_DATA.mocks),
        vocab: mergedVocab,
        roadmapDone: parsed.roadmapDone || {},
        extraAcademic: parsed.extraAcademic || []
      };
    }
  } catch (e) {
    console.warn("Failed to load localStorage state:", e);
  }
  return {
    mocks: structuredClone(window.TOEFL_DEFAULT_DATA.mocks),
    vocab: structuredClone(window.TOEFL_DEFAULT_DATA.vocab),
    roadmapDone: {},
    extraAcademic: []
  };
}

// ---------------- Speech Synthesis (美式英语发音) ----------------
let preferredVoice = null;
function pickEnglishVoice() {
  if (!("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  return (
    voices.find(v => /en-US/i.test(v.lang) && /Aria|Jenny|Guy|Samantha|Google US English|Natural/i.test(v.name)) ||
    voices.find(v => /en-US/i.test(v.lang)) ||
    voices.find(v => /^en/i.test(v.lang)) ||
    null
  );
}

if ("speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    preferredVoice = pickEnglishVoice();
  };
}

window.speakText = function(text, btnEl, rate = 0.92) {
  if (!("speechSynthesis" in window)) {
    alert("当前浏览器不支持语音朗读功能。");
    return;
  }
  window.speechSynthesis.cancel();
  document.querySelectorAll(".speak-btn.speaking").forEach(el => el.classList.remove("speaking"));

  const cleanText = String(text || "").replace(/\s*\/\s*/g, ", ");
  const utter = new SpeechSynthesisUtterance(cleanText);
  utter.lang = "en-US";
  utter.rate = rate;
  const voice = preferredVoice || pickEnglishVoice();
  if (voice) utter.voice = voice;

  if (btnEl) {
    btnEl.classList.add("speaking");
    utter.onend = () => btnEl.classList.remove("speaking");
    utter.onerror = () => btnEl.classList.remove("speaking");
  }
  window.speechSynthesis.speak(utter);
};

function highlightWordInExample(example, word) {
  if (!example) return "";
  const safeEx = escapeHtml(example);
  const cleanWord = String(word || "").trim();
  if (!cleanWord) return safeEx;
  const escapedReg = cleanWord.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`\\b(${escapedReg}[a-z]*)\\b`, "gi");
  return safeEx.replace(regex, '<mark class="ex-hl">$1</mark>');
}

const SPEAKER_ICON_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>`;

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn("Failed to save state:", e);
  }
}

// 2026 新版托福总分计算：四科均分四舍五入至最近的 0.5
function calcOverall(r, l, s, w) {
  const vals = [r, l, s, w].filter(v => typeof v === "number" && !Number.isNaN(v));
  if (vals.length === 0) return null;
  const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
  return Math.round(avg * 2) / 2;
}

function formatBand(v) {
  if (v === null || v === undefined || Number.isNaN(v)) return "未评分";
  return Number(v).toFixed(1).replace(/\.0$/, ".0");
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ---------------- Tab Navigation ----------------
function initTabs() {
  const tabs = document.querySelectorAll(".nav-tab");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      tabs.forEach(t => t.classList.toggle("active", t === tab));
      document.querySelectorAll(".tab-panel").forEach(p => {
        p.classList.toggle("active", p.id === `panel-${target}`);
      });
    });
  });
}

// ---------------- Overview & Decision Engine ----------------
function renderOverview() {
  const latest = state.mocks[state.mocks.length - 1];
  const threeDecisionMocks = state.mocks.filter(m => !m.isBaseline).slice(0, 3);

  // Update KPI badges
  const latestOverall = calcOverall(latest.reading, latest.listening, latest.speaking, latest.writing);
  const kpiOverallEl = document.getElementById("kpi-overall");
  const kpiOverallMeta = document.getElementById("kpi-overall-meta");

  if (latest.speaking === null) {
    const threeAvg = calcOverall(latest.reading, latest.listening, null, latest.writing);
    kpiOverallEl.textContent = `${threeAvg.toFixed(1)}*`;
    kpiOverallMeta.textContent = `三科均分（口语未评分；若口语估 4.0，总分约 3.5）`;
  } else {
    kpiOverallEl.textContent = latestOverall.toFixed(1);
    const gap = Math.max(0, 5.0 - latestOverall).toFixed(1);
    kpiOverallMeta.textContent = gap > 0 ? `距东京大学目标 5.0 还差 ${gap} 分` : `已达到东京大学目标 5.0！`;
  }

  document.getElementById("kpi-listening").textContent = formatBand(latest.listening);
  document.getElementById("kpi-reading").textContent = formatBand(latest.reading);
  document.getElementById("kpi-writing").textContent = formatBand(latest.writing);

  // Render 4 decision slots: Baseline + Mock 1, 2, 3
  const slotsEl = document.getElementById("decision-slots");
  const slotConfigs = [
    { label: "基线模考 (Mock #0)", mock: state.mocks[0], isBaseline: true },
    { label: "关键模考 #1", mock: threeDecisionMocks[0] || null, isBaseline: false },
    { label: "关键模考 #2", mock: threeDecisionMocks[1] || null, isBaseline: false },
    { label: "关键模考 #3", mock: threeDecisionMocks[2] || null, isBaseline: false }
  ];

  slotsEl.innerHTML = slotConfigs.map((slot, idx) => {
    if (!slot.mock) {
      return `
        <div class="slot-card">
          <div class="slot-head">
            <span>${slot.label}</span>
            <span class="tag tag-muted">待完成</span>
          </div>
          <div class="slot-score tabular" style="color: var(--text-muted)">--</div>
          <div style="font-size:13px; color:var(--text-muted); margin-bottom:10px;">
            计划未来两周内完成并录入
          </div>
          <button class="btn btn-sm" onclick="openMockModal()">+ 录入本次模考</button>
        </div>
      `;
    }
    const m = slot.mock;
    const ov = calcOverall(m.reading, m.listening, m.speaking, m.writing);
    const ovLabel = m.speaking === null ? `${ov.toFixed(1)}*` : ov.toFixed(1);
    return `
      <div class="slot-card ${slot.isBaseline ? "baseline" : "filled"}">
        <div class="slot-head">
          <span>${slot.label}</span>
          <span class="tag ${slot.isBaseline ? "tag-blue" : "tag-sky"}">${escapeHtml(m.date)}</span>
        </div>
        <div class="slot-score tabular">${ovLabel} <span style="font-size:13px;font-weight:500;color:var(--text-muted)">/ 6.0</span></div>
        <div class="slot-sub tabular">
          <span>阅读: <strong>${formatBand(m.reading)}</strong></span>
          <span>听力: <strong>${formatBand(m.listening)}</strong></span>
          <span>写作: <strong>${formatBand(m.writing)}</strong></span>
          <span>口语: <strong>${m.speaking === null ? "未评" : formatBand(m.speaking)}</strong></span>
        </div>
        <div style="font-size:12px; color:var(--text-muted); margin-top:8px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;" title="${escapeHtml(m.name)}">
          ${escapeHtml(m.name)}
        </div>
      </div>
    `;
  }).join("");

  // Decision Engine Verdict
  const verdictEl = document.getElementById("decision-verdict");
  if (threeDecisionMocks.length === 0) {
    verdictEl.innerHTML = `
      <strong>当前决策状态：等待第 1–3 次正式模考数据（已完成 0 / 3）</strong>
      <p style="margin-top:6px; font-size:14px; color:var(--text-secondary);">
        判定标准已设定：未来两周完成 3 次关键模考后，若<strong>后三次均分 ≥ 4.0</strong>（或第 3 次达到 <strong>≥ 4.5</strong> 且阅读稳定进入 Hard 档、写作 ≥ 4.0），系统将推荐 <strong>60 天极速冲刺</strong>；若阅读/写作仍在 3.0–3.5 徘徊，则推荐 <strong>90 天稳步出分</strong>。
      </p>
    `;
  } else {
    const scored = threeDecisionMocks.map(m => calcOverall(m.reading, m.listening, m.speaking, m.writing)).filter(v => v !== null);
    const avg3 = scored.reduce((a, b) => a + b, 0) / scored.length;
    const lastM = threeDecisionMocks[threeDecisionMocks.length - 1];
    const lastOv = calcOverall(lastM.reading, lastM.listening, lastM.speaking, lastM.writing);
    const recommend60 = (avg3 >= 4.0) || (lastOv >= 4.5 && (lastM.reading || 0) >= 4.5 && (lastM.writing || 0) >= 4.0);
    const progressNote = threeDecisionMocks.length < 3 ? `（目前已完成 ${threeDecisionMocks.length}/3 次，当前为阶段性预判）` : `（3 次关键模考已全部完成，最终建议）`;

    verdictEl.style.borderLeftColor = recommend60 ? "var(--accent-emerald)" : "var(--accent-blue)";
    verdictEl.innerHTML = `
      <strong>${recommend60 ? "推荐方案：60 天内冲刺考试" : "推荐方案：90 天稳扎稳打方案"} ${progressNote}</strong>
      <p style="margin-top:6px; font-size:14px; color:var(--text-secondary);">
        关键模考均分 <strong class="tabular">${avg3.toFixed(2)}</strong>，最近一次综合表现 <strong class="tabular">${lastOv.toFixed(1)}</strong>。
        ${recommend60
          ? "你的适应速度与提分斜率已经达标，阅读/听力优势足以在 60 天内把总分推到 5.0（四科总和 ≥ 19.0）。"
          : "目前距离 5.0 仍需稳固阅读 Hard 路由与写作基础分，选择 90 天周期能更从容地消化生词与模考复盘，避免仓促上考场。"}
      </p>
    `;
  }

  renderTrendChart();
  renderMockHistoryTable();
}

function renderTrendChart() {
  const container = document.getElementById("trend-chart");
  const mocks = state.mocks;
  const W = 680;
  const H = 220;
  const padL = 42;
  const padR = 24;
  const padT = 22;
  const padB = 34;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;

  const yPos = val => padT + innerH * (1 - (val - 1) / 5);
  const count = Math.max(mocks.length, 4);
  const xPos = idx => padL + (innerW * idx) / (count - 1);

  let gridLines = "";
  for (let band = 1; band <= 6; band++) {
    const y = yPos(band);
    const isTarget = band === 5;
    gridLines += `
      <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}"
        stroke="${isTarget ? "rgba(64,156,255,0.75)" : "rgba(255,255,255,0.12)"}"
        stroke-dasharray="${isTarget ? "6 4" : ""}" stroke-width="${isTarget ? 1.5 : 1}" />
      <text x="${padL - 10}" y="${y + 4}" text-anchor="end" fill="${isTarget ? "#409cff" : "#c7c7cc"}" font-size="11" font-weight="${isTarget ? 600 : 400}">${band}.0</text>
    `;
  }

  const series = [
    { key: "reading", label: "阅读", color: "#409cff" },
    { key: "listening", label: "听力", color: "#32d74b" },
    { key: "writing", label: "写作", color: "#ff6961" },
    { key: "speaking", label: "口语", color: "#70d7ff" }
  ];

  let paths = "";
  let dots = "";

  series.forEach(s => {
    const pts = [];
    mocks.forEach((m, i) => {
      if (typeof m[s.key] === "number") {
        pts.push({ x: xPos(i), y: yPos(m[s.key]), val: m[s.key] });
      }
    });
    if (pts.length > 1) {
      const d = pts.map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
      paths += `<path d="${d}" fill="none" stroke="${s.color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />`;
    }
    pts.forEach(p => {
      dots += `<circle cx="${p.x}" cy="${p.y}" r="4.5" fill="${s.color}" stroke="#121214" stroke-width="1.5"><title>${s.label}: ${p.val}</title></circle>`;
    });
  });

  let xLabels = "";
  for (let i = 0; i < count; i++) {
    const x = xPos(i);
    const label = mocks[i] ? (i === 0 ? "基线 #0" : `模考 #${i}`) : `模考 #${i}`;
    xLabels += `<text x="${x}" y="${H - 10}" text-anchor="middle" fill="#c7c7cc" font-size="11">${label}</text>`;
  }

  container.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${W}px; display:block;">
      ${gridLines}
      <text x="${W - padR}" y="${yPos(5) - 6}" text-anchor="end" fill="#409cff" font-size="11" font-weight="600">东大目标线 5.0</text>
      ${paths}
      ${dots}
      ${xLabels}
    </svg>
    <div style="display:flex; gap:16px; flex-wrap:wrap; margin-top:8px; font-size:12px; color:var(--text-muted);">
      ${series.map(s => `<span style="display:inline-flex;align-items:center;gap:6px;"><i style="width:10px;height:10px;border-radius:50%;background:${s.color};display:inline-block;"></i>${s.label}</span>`).join("")}
    </div>
  `;
}

function renderMockHistoryTable() {
  const tbody = document.getElementById("mock-history-body");
  tbody.innerHTML = state.mocks.map((m, idx) => {
    const ov = calcOverall(m.reading, m.listening, m.speaking, m.writing);
    const ovStr = m.speaking === null ? `${ov.toFixed(1)}*` : ov.toFixed(1);
    return `
      <tr>
        <td><span class="tag ${m.isBaseline ? "tag-blue" : "tag-sky"}">${m.isBaseline ? "基线 #0" : `模考 #${idx}`}</span></td>
        <td><strong>${escapeHtml(m.name)}</strong><div style="font-size:12px;color:var(--text-muted);">${escapeHtml(m.date)}</div></td>
        <td class="tabular"><strong>${ovStr}</strong></td>
        <td class="tabular">${formatBand(m.reading)}</td>
        <td class="tabular">${formatBand(m.listening)}</td>
        <td class="tabular">${formatBand(m.writing)}</td>
        <td class="tabular">${m.speaking === null ? '<span style="color:var(--text-muted)">未评分</span>' : formatBand(m.speaking)}</td>
        <td style="font-size:13px;color:var(--text-secondary);max-width:280px;">${escapeHtml(m.notes || "—")}</td>
        <td>
          ${m.isBaseline ? '<span style="font-size:12px;color:var(--text-muted)">锁定</span>' : `<button class="btn btn-sm btn-ghost" onclick="deleteMock('${m.id}')">删除</button>`}
        </td>
      </tr>
    `;
  }).join("");
}

// ---------------- UTokyo 5.0 Score Simulator ----------------
function initSimulator() {
  const ids = ["sim-r", "sim-l", "sim-s", "sim-w"];
  const update = () => {
    const r = parseFloat(document.getElementById("sim-r").value);
    const l = parseFloat(document.getElementById("sim-l").value);
    const s = parseFloat(document.getElementById("sim-s").value);
    const w = parseFloat(document.getElementById("sim-w").value);

    document.getElementById("sim-r-val").textContent = r.toFixed(1);
    document.getElementById("sim-l-val").textContent = l.toFixed(1);
    document.getElementById("sim-s-val").textContent = s.toFixed(1);
    document.getElementById("sim-w-val").textContent = w.toFixed(1);

    const sum = r + l + s + w;
    const rawAvg = sum / 4;
    const rounded = Math.round(rawAvg * 2) / 2;
    const hit = rounded >= 5.0;

    document.getElementById("sim-total-band").textContent = rounded.toFixed(1);
    document.getElementById("sim-total-band").style.color = hit ? "var(--accent-emerald)" : "var(--accent-blue)";
    document.getElementById("sim-detail").textContent = `四科总和 ${sum.toFixed(1)}（均分 ${rawAvg.toFixed(3)} → 四舍五入 ${rounded.toFixed(1)}）`;
    document.getElementById("sim-status").innerHTML = hit
      ? '<span class="tag tag-emerald">达成东大 5.0 目标</span>'
      : `<span class="tag tag-rose">距 5.0 差 ${(19.0 - sum).toFixed(1)} 小分</span>`;
  };

  ids.forEach(id => document.getElementById(id).addEventListener("input", update));
  update();
}

window.applyPresetStrategy = function(r, l, s, w) {
  document.getElementById("sim-r").value = r;
  document.getElementById("sim-l").value = l;
  document.getElementById("sim-s").value = s;
  document.getElementById("sim-w").value = w;
  document.getElementById("sim-r").dispatchEvent(new Event("input"));
};

// ---------------- Diagnostic Panel (Mock #0) ----------------
function renderDiagnostic() {
  const d = window.TOEFL_DEFAULT_DATA.baselineDiagnostic;

  // Reading Module 1 & 2 bars
  const renderTaskBars = (tasks) => tasks.map(t => {
    const pct = Math.round((t.correct / t.total) * 100);
    const color = t.status === "good" ? "var(--accent-emerald)" : t.status === "warn" ? "var(--accent-blue)" : "var(--accent-rose)";
    return `
      <div class="bar-row">
        <div class="bar-meta">
          <span>${escapeHtml(t.name)}</span>
          <span class="tabular"><strong>${t.correct}/${t.total}</strong> (${pct}%) · ${t.time}</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill" style="width:${pct}%; background:${color};"></div>
        </div>
      </div>
    `;
  }).join("");

  document.getElementById("diag-reading-m1").innerHTML = renderTaskBars(d.reading.module1.tasks);
  document.getElementById("diag-reading-m2").innerHTML = renderTaskBars(d.reading.module2.tasks);

  document.getElementById("diag-reading-mistakes").innerHTML = d.reading.mistakes.map(m => `
    <tr>
      <td class="tabular"><strong>${m.q}</strong></td>
      <td>${escapeHtml(m.type)}</td>
      <td class="ans-wrong">${escapeHtml(m.user)}</td>
      <td class="ans-right">${escapeHtml(m.right)}</td>
      <td style="color:var(--text-secondary)">${escapeHtml(m.cause)}</td>
    </tr>
  `).join("");

  document.getElementById("diag-listening-mistakes").innerHTML = d.listening.mistakes.map(m => `
    <tr>
      <td class="tabular"><strong>${m.q}</strong></td>
      <td>${escapeHtml(m.type)}</td>
      <td class="ans-wrong">${escapeHtml(m.user)}</td>
      <td class="ans-right">${escapeHtml(m.right)}</td>
      <td style="color:var(--text-secondary)">${escapeHtml(m.cause)}</td>
    </tr>
  `).join("");

  document.getElementById("diag-bs-mistakes").innerHTML = d.writing.buildSentence.mistakes.map(m => `
    <tr>
      <td class="tabular"><strong>${m.q}</strong></td>
      <td>
        <div style="font-size:12px;color:var(--text-muted);margin-bottom:4px;">${escapeHtml(m.prompt)}</div>
        <div class="ans-wrong">${escapeHtml(m.user)}</div>
        <div class="ans-right" style="margin-top:3px;">${escapeHtml(m.right)}</div>
      </td>
      <td style="color:var(--text-secondary)">${escapeHtml(m.cause)}</td>
    </tr>
  `).join("");

  document.getElementById("diag-email-orig").innerHTML = d.writing.email.originalHtml;
  document.getElementById("diag-email-fix").innerHTML = d.writing.email.polishedHtml;
  document.getElementById("diag-email-issues").innerHTML = d.writing.email.issues.map(i => `<li>${escapeHtml(i)}</li>`).join("");

  document.getElementById("diag-disc-orig").innerHTML = d.writing.discussion.originalHtml;
  document.getElementById("diag-disc-fix").innerHTML = d.writing.discussion.polishedHtml;
  document.getElementById("diag-disc-issues").innerHTML = d.writing.discussion.issues.map(i => `<li>${escapeHtml(i)}</li>`).join("");
}

// ---------------- Section Roadmap ----------------
function renderRoadmap() {
  const container = document.getElementById("roadmap-container");
  const maps = window.TOEFL_DEFAULT_DATA.roadmap;

  container.innerHTML = maps.map(sec => `
    <div class="card">
      <div class="card-title">
        <div>
          <span style="font-size:18px;font-weight:700;">${escapeHtml(sec.section)}</span>
          <span class="tag tag-${sec.accent}" style="margin-left:8px;">${escapeHtml(sec.priority)}</span>
        </div>
        <div class="tabular" style="font-size:15px;">
          <span style="color:var(--text-muted)">当前</span> <strong>${sec.current}</strong>
          <span style="color:var(--text-muted);margin:0 4px;">→</span>
          <span style="color:var(--accent-${sec.accent});font-weight:700;">目标 ${sec.target}</span>
        </div>
      </div>
      <p style="font-size:14px;color:var(--text-secondary);margin-bottom:18px;">${escapeHtml(sec.summary)}</p>
      ${sec.phases.map(p => `
        <div class="roadmap-phase">
          <h4>${escapeHtml(p.title)}</h4>
          ${p.items.map(it => {
            const done = !!state.roadmapDone[it.id];
            return `
              <label class="check-item ${done ? "done" : ""}">
                <input type="checkbox" ${done ? "checked" : ""} onchange="toggleRoadmapItem('${it.id}', this.checked)">
                <span>${escapeHtml(it.text)}</span>
              </label>
            `;
          }).join("")}
        </div>
      `).join("")}
    </div>
  `).join("");
}

window.toggleRoadmapItem = function(id, checked) {
  state.roadmapDone[id] = checked;
  saveState();
  renderRoadmap();
};

// ---------------- Vocabulary Vault ----------------
function renderVocab() {
  const total = state.vocab.length;
  const unmastered = state.vocab.filter(v => !v.mastered).length;
  document.getElementById("vocab-count-badge").textContent = unmastered;
  document.getElementById("vocab-stats").textContent = `共收录 ${total} 个重点词 · 未掌握 ${unmastered} 个 · 重点标星 ${state.vocab.filter(v => v.starred).length} 个`;

  const filtered = state.vocab.filter(v => {
    if (vocabFilter === "重点标星" && !v.starred) return false;
    if (vocabFilter === "未掌握" && v.mastered) return false;
    if (vocabFilter === "已掌握" && !v.mastered) return false;
    if (["完形错词", "学术高频", "写作易拼错", "自定义"].includes(vocabFilter) && v.category !== vocabFilter) return false;

    if (vocabSearch.trim()) {
      const q = vocabSearch.trim().toLowerCase();
      return (
        v.word.toLowerCase().includes(q) ||
        v.meaning.toLowerCase().includes(q) ||
        (v.note || "").toLowerCase().includes(q)
      );
    }
    return true;
  });

  const grid = document.getElementById("vocab-grid");
  grid.classList.toggle("quiz-hide", quizHideMode);

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="card" style="grid-column:1/-1;text-align:center;color:var(--text-muted);padding:36px;">没有匹配的生词，试试切换筛选条件或点击右上角「+ 添加生词」。</div>`;
    return;
  }

  grid.innerHTML = filtered.map(v => {
    const catTag = v.category === "完形错词" ? "tag-rose" : v.category === "学术高频" ? "tag-sky" : v.category === "写作易拼错" ? "tag-indigo" : "tag-muted";
    const safeWordAttr = escapeHtml(v.word).replace(/'/g, "&#39;");
    const safeExAttr = escapeHtml(v.example || "").replace(/'/g, "&#39;");
    return `
      <div class="vocab-card ${v.starred ? "starred" : ""} ${v.mastered ? "mastered" : ""}">
        <div class="vocab-word-row">
          <div class="vocab-word-main">
            <span class="vocab-word">${escapeHtml(v.word)}</span>
            <button type="button" class="speak-btn" onclick="speakText('${safeWordAttr}', this, 0.9)" title="点击朗读美式发音" aria-label="朗读 ${safeWordAttr}">
              ${SPEAKER_ICON_SVG}
            </button>
            <span class="vocab-pos">${escapeHtml(v.pos || "")}</span>
          </div>
          <span class="tag ${catTag}">${escapeHtml(v.category)}</span>
        </div>
        <div class="vocab-meaning" onclick="this.classList.toggle('revealed')" title="自测模式下点击显示/隐藏释义">
          ${escapeHtml(v.meaning)}
        </div>
        ${v.example ? `
          <div class="vocab-example">
            <div class="vocab-example-en">
              <span>${highlightWordInExample(v.example, v.word)}</span>
              <button type="button" class="speak-btn speak-btn-sm" onclick="speakText('${safeExAttr}', this, 0.94)" title="朗读托福例句" aria-label="朗读例句">
                ${SPEAKER_ICON_SVG}
              </button>
            </div>
            ${v.exampleZh ? `<div class="vocab-example-zh">${escapeHtml(v.exampleZh)}</div>` : ""}
          </div>
        ` : ""}
        ${v.note ? `<div class="vocab-note">${escapeHtml(v.note)}</div>` : ""}
        <div style="font-size:12px;color:var(--text-muted);">来源：${escapeHtml(v.source || "自主添加")}</div>
        <div class="vocab-actions">
          <div style="display:flex;gap:6px;">
            <button class="btn btn-sm btn-ghost" onclick="toggleVocabStar('${v.id}')" title="标星重点复习">
              ${v.starred ? "★ 已标星" : "☆ 标星"}
            </button>
            <button class="btn btn-sm btn-ghost" onclick="toggleVocabMaster('${v.id}')">
              ${v.mastered ? "✓ 已掌握" : "标为掌握"}
            </button>
          </div>
          <button class="btn btn-sm btn-ghost" onclick="deleteVocab('${v.id}')" style="color:var(--text-muted)">删除</button>
        </div>
      </div>
    `;
  }).join("");
}

window.toggleVocabStar = function(id) {
  const item = state.vocab.find(v => v.id === id);
  if (item) { item.starred = !item.starred; saveState(); renderVocab(); }
};

window.toggleVocabMaster = function(id) {
  const item = state.vocab.find(v => v.id === id);
  if (item) { item.mastered = !item.mastered; saveState(); renderVocab(); }
};

window.deleteVocab = function(id) {
  state.vocab = state.vocab.filter(v => v.id !== id);
  saveState();
  renderVocab();
};

function initVocabControls() {
  document.querySelectorAll("#vocab-filters .pill").forEach(pill => {
    pill.addEventListener("click", () => {
      vocabFilter = pill.dataset.filter;
      document.querySelectorAll("#vocab-filters .pill").forEach(p => p.classList.toggle("active", p === pill));
      renderVocab();
    });
  });

  document.getElementById("vocab-search").addEventListener("input", e => {
    vocabSearch = e.target.value;
    renderVocab();
  });

  document.getElementById("btn-quiz-hide").addEventListener("click", e => {
    quizHideMode = !quizHideMode;
    e.currentTarget.classList.toggle("btn-primary", quizHideMode);
    e.currentTarget.textContent = quizHideMode ? "已开启遮挡自测（点击释义查看）" : "遮挡中文自测";
    renderVocab();
  });
}

// ---------------- Modals (Add Mock / Add Vocab / Backup) ----------------
window.openMockModal = function() {
  document.getElementById("mock-date").value = new Date().toISOString().slice(0, 10);
  document.getElementById("modal-mock").classList.add("open");
};

window.openVocabModal = function() {
  document.getElementById("modal-vocab").classList.add("open");
};

window.closeModals = function() {
  document.querySelectorAll(".modal-backdrop").forEach(m => m.classList.remove("open"));
};

window.submitNewMock = function(e) {
  e.preventDefault();
  const name = document.getElementById("mock-name").value.trim() || `模考 #${state.mocks.length}`;
  const date = document.getElementById("mock-date").value || new Date().toISOString().slice(0, 10);
  const reading = parseFloat(document.getElementById("mock-r").value);
  const listening = parseFloat(document.getElementById("mock-l").value);
  const writing = parseFloat(document.getElementById("mock-w").value);
  const sRaw = document.getElementById("mock-s").value.trim();
  const speaking = sRaw === "" ? null : parseFloat(sRaw);
  const notes = document.getElementById("mock-notes").value.trim();

  state.mocks.push({
    id: `mock-${Date.now()}`,
    phase: `模考 #${state.mocks.length}`,
    isBaseline: false,
    name,
    date,
    reading,
    listening,
    writing,
    speaking,
    notes
  });
  saveState();
  renderOverview();
  e.target.reset();
  closeModals();
};

window.deleteMock = function(id) {
  state.mocks = state.mocks.filter(m => m.id !== id);
  saveState();
  renderOverview();
};

window.submitNewVocab = function(e) {
  e.preventDefault();
  const word = document.getElementById("v-word").value.trim();
  const pos = document.getElementById("v-pos").value.trim();
  const meaning = document.getElementById("v-meaning").value.trim();
  const category = document.getElementById("v-category").value;
  const source = document.getElementById("v-source").value.trim() || "模考复盘";
  const example = document.getElementById("v-example").value.trim();
  const exampleZh = document.getElementById("v-example-zh").value.trim();
  const note = document.getElementById("v-note").value.trim();

  if (!word || !meaning) return;
  state.vocab.unshift({
    id: `v-${Date.now()}`,
    word,
    pos,
    meaning,
    category,
    source,
    example,
    exampleZh,
    note,
    starred: true,
    mastered: false
  });
  saveState();
  renderVocab();
  e.target.reset();
  closeModals();
};

window.exportBackup = function() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `toefl-workbench-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
};

window.importBackup = function(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (Array.isArray(data.mocks) && Array.isArray(data.vocab)) {
        state = {
          mocks: data.mocks,
          vocab: data.vocab,
          roadmapDone: data.roadmapDone || {}
        };
        saveState();
        renderOverview();
        renderRoadmap();
        renderVocab();
        alert("数据导入成功！");
      } else {
        alert("备份文件格式不正确。");
      }
    } catch {
      alert("无法解析 JSON 文件。");
    }
  };
  reader.readAsText(file);
};

// ---------------- C-Test Lab (完形拼写训练：单题模式 + 短文模式) ----------------
let wtPool = "mix";
let wtQueue = [];
let wtIndex = 0;
let wtCorrect = 0;
let wtAnswered = 0;
let wtHintRevealed = 0;
let wtLastResult = null;

let ptCurrentId = "p1";
let ptShowHints = false;
let ptSubmitted = false;
let ptTimerInterval = null;
let ptSecondsLeft = 150;
let ptWrongWords = [];

function splitCWord(word) {
  const clean = String(word || "").trim();
  // 只对单个英文单词按托福 Complete the Words 规则切分（前一半给定，后一半待拼）
  const prefixLen = Math.max(1, Math.floor(clean.length / 2));
  return {
    prefix: clean.slice(0, prefixLen),
    suffix: clean.slice(prefixLen)
  };
}

function shuffleArr(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getAllAcademicWords() {
  const base = (window.TOEFL_ACADEMIC_BANK && window.TOEFL_ACADEMIC_BANK.words) || [];
  const extra = state.extraAcademic || [];
  return [...base, ...extra];
}

function getSingleWordMissedPool() {
  // 过滤出适合 C-Test 拼写的单英文词（不含空格/斜杠）
  return state.vocab
    .filter(v => !v.mastered && /^[a-zA-Z]{4,}$/.test(v.word.trim()))
    .map(v => ({
      word: v.word.trim(),
      pos: v.pos || "",
      meaning: v.meaning,
      example: v.example || "",
      exampleZh: v.exampleZh || "",
      origin: "missed",
      sourceLabel: `错词复现 · ${v.source || "生词本"}`
    }));
}

function getAcademicPool() {
  return getAllAcademicWords()
    .filter(w => /^[a-zA-Z]{4,}$/.test(w.word.trim()))
    .map(w => ({
      word: w.word.trim(),
      pos: w.pos || "",
      meaning: w.meaning,
      example: w.example || "",
      exampleZh: w.exampleZh || "",
      origin: "nawl",
      sourceLabel: `NAWL/AWL 5.0 · ${w.field || "学术词库"}`
    }));
}

window.startWordDrill = function() {
  const missed = shuffleArr(getSingleWordMissedPool());
  const academic = shuffleArr(getAcademicPool());
  let picked = [];

  if (wtPool === "missed") {
    picked = missed.slice(0, 10);
  } else if (wtPool === "nawl") {
    picked = academic.slice(0, 10);
  } else {
    // 50/50 混合：5 个已错词 + 5 个 5.0 学术词
    const halfMissed = missed.slice(0, 5);
    const usedSet = new Set(halfMissed.map(x => x.word.toLowerCase()));
    const halfAcad = academic.filter(x => !usedSet.has(x.word.toLowerCase())).slice(0, 10 - halfMissed.length);
    picked = shuffleArr([...halfMissed, ...halfAcad]);
  }

  wtQueue = picked;
  wtIndex = 0;
  wtCorrect = 0;
  wtAnswered = 0;
  wtHintRevealed = 0;
  wtLastResult = null;
  renderWordDrill();
};

function renderWordDrill() {
  const badge = document.getElementById("wt-score-badge");
  const stage = document.getElementById("wt-stage");
  if (!stage) return;

  badge.textContent = `本轮：${wtCorrect} / ${wtAnswered}（共 ${wtQueue.length} 题）`;

  if (wtQueue.length === 0) {
    stage.innerHTML = `<div style="color:var(--text-muted);text-align:center;padding:24px;">当前筛选池暂无可拼写单词，请切换到「50/50 混合」或「开源 5.0 学术词」。</div>`;
    return;
  }

  if (wtIndex >= wtQueue.length) {
    const pct = wtQueue.length ? Math.round((wtCorrect / wtQueue.length) * 100) : 0;
    stage.innerHTML = `
      <div style="text-align:center;padding:18px 0;">
        <div class="tag ${pct >= 80 ? "tag-emerald" : "tag-blue"}" style="margin-bottom:10px;">本轮拼写训练完成</div>
        <div style="font-size:34px;font-weight:700;color:#ffffff;margin-bottom:8px;" class="tabular">${wtCorrect} / ${wtQueue.length}（${pct}%）</div>
        <p style="color:var(--text-secondary);margin-bottom:18px;">
          ${pct >= 80 ? "拼写准确度已达到托福 5.0 路由安全线！建议切换到「托福短文模式」演练语境完形。" : "错词已可一键收入生词本，建议再来一轮把后缀拼写彻底练熟。"}
        </p>
        <button class="btn btn-primary" onclick="startWordDrill()">再来一轮（10 题）</button>
      </div>
    `;
    return;
  }

  const item = wtQueue[wtIndex];
  const { prefix, suffix } = splitCWord(item.word);
  const shownPrefix = prefix + suffix.slice(0, wtHintRevealed);
  const remainSuffix = suffix.slice(wtHintRevealed);
  const safeWordAttr = escapeHtml(item.word).replace(/'/g, "&#39;");

  stage.innerHTML = `
    <div class="wt-header">
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
        <span class="tag ${item.origin === "missed" ? "tag-rose" : "tag-sky"}">${escapeHtml(item.sourceLabel)}</span>
        <span style="font-size:13px;color:var(--text-muted);" class="tabular">第 ${wtIndex + 1} / ${wtQueue.length} 题</span>
      </div>
      <span style="font-size:12.5px;color:var(--text-muted);">回车键提交 · 仅输入后半段字母</span>
    </div>

    <div class="wt-meaning">${escapeHtml(item.meaning)} <span style="font-size:15px;font-weight:500;color:var(--text-muted);">${escapeHtml(item.pos)}</span></div>
    <div class="wt-meta">托福填词规则：已给出前 ${shownPrefix.length} 个字母，还需补全 <strong style="color:#ffffff;">${remainSuffix.length}</strong> 个字母</div>

    <div>
      <div class="wt-input-wrap">
        <span class="wt-prefix">${escapeHtml(shownPrefix)}</span>
        <input
          type="text"
          id="wt-answer-input"
          class="wt-suffix-input"
          autocomplete="off"
          spellcheck="false"
          maxlength="${remainSuffix.length + 4}"
          style="width:${Math.max(remainSuffix.length + 2, 4)}ch;"
          placeholder="${"_".repeat(remainSuffix.length)}"
          ${wtLastResult ? "disabled" : ""}
        />
      </div>
    </div>

    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
      ${!wtLastResult ? `
        <button class="btn btn-primary" onclick="checkWordAnswer()">检查拼写 (Enter)</button>
        <button class="btn" onclick="revealOneLetter()">提示 1 个字母</button>
        <button class="btn btn-ghost" onclick="giveUpWordAnswer()">直接看答案</button>
      ` : `
        <button class="btn btn-primary" onclick="nextWordQuestion()">下一题 (Enter) →</button>
        <button type="button" class="btn" onclick="speakText('${safeWordAttr}', this, 0.9)">朗读发音</button>
        ${!wtLastResult.isCorrect ? `<button class="btn" onclick="addWordToVaultFromDrill(${wtIndex})">+ 加入重点生词本</button>` : ""}
      `}
    </div>

    ${wtLastResult ? `
      <div class="wt-feedback ${wtLastResult.isCorrect ? "ok" : "err"}">
        <div style="font-size:15px;font-weight:600;color:#ffffff;margin-bottom:6px;">
          ${wtLastResult.isCorrect
            ? `✓ 拼写正确：${escapeHtml(item.word)}`
            : `✕ 拼写有误：你拼了 <span class="ans-wrong">${escapeHtml(wtLastResult.userFull)}</span> → 正确为 <span class="ans-right">${escapeHtml(item.word)}</span>`}
        </div>
        ${item.example ? `
          <div style="font-size:13.5px;color:var(--text-secondary);margin-top:6px;">
            ${highlightWordInExample(item.example, item.word)}
            ${item.exampleZh ? `<div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">${escapeHtml(item.exampleZh)}</div>` : ""}
          </div>
        ` : ""}
      </div>
    ` : ""}
  `;

  const input = document.getElementById("wt-answer-input");
  if (input && !wtLastResult) {
    input.focus();
    input.addEventListener("keydown", e => {
      if (e.key === "Enter") {
        e.preventDefault();
        checkWordAnswer();
      }
    });
  }
}

window.revealOneLetter = function() {
  const item = wtQueue[wtIndex];
  if (!item || wtLastResult) return;
  const { suffix } = splitCWord(item.word);
  if (wtHintRevealed < suffix.length - 1) {
    wtHintRevealed++;
    renderWordDrill();
  }
};

window.checkWordAnswer = function() {
  const item = wtQueue[wtIndex];
  if (!item || wtLastResult) return;
  const input = document.getElementById("wt-answer-input");
  const typed = (input ? input.value : "").trim();
  const { prefix, suffix } = splitCWord(item.word);
  const shownPrefix = prefix + suffix.slice(0, wtHintRevealed);
  const userFull = (shownPrefix + typed).toLowerCase();
  const isCorrect = userFull === item.word.toLowerCase();

  wtAnswered++;
  if (isCorrect) wtCorrect++;
  wtLastResult = { isCorrect, userFull: shownPrefix + typed };
  renderWordDrill();
  speakText(item.word, null, 0.9);
};

window.giveUpWordAnswer = function() {
  const item = wtQueue[wtIndex];
  if (!item || wtLastResult) return;
  const { prefix, suffix } = splitCWord(item.word);
  const shownPrefix = prefix + suffix.slice(0, wtHintRevealed);
  wtAnswered++;
  wtLastResult = { isCorrect: false, userFull: shownPrefix + "___" };
  renderWordDrill();
  speakText(item.word, null, 0.9);
};

window.nextWordQuestion = function() {
  wtIndex++;
  wtHintRevealed = 0;
  wtLastResult = null;
  renderWordDrill();
};

window.addWordToVaultFromDrill = function(idx) {
  const item = wtQueue[idx];
  if (!item) return;
  addSingleWordToVault(item);
};

function addSingleWordToVault(item) {
  const exists = state.vocab.find(v => v.word.toLowerCase() === item.word.toLowerCase());
  if (exists) {
    exists.starred = true;
    exists.mastered = false;
  } else {
    state.vocab.unshift({
      id: `v-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      word: item.word,
      pos: item.pos || "",
      meaning: item.meaning || "",
      category: "完形错词",
      source: item.sourceLabel || "完形拼写训练",
      example: item.example || "",
      exampleZh: item.exampleZh || "",
      note: "在完形拼写训练中拼错，已自动标星。",
      starred: true,
      mastered: false
    });
  }
  saveState();
  renderVocab();
}

// ---------------- Passage C-Test (托福短文完形模式) ----------------
function renderPassageSelector() {
  const sel = document.getElementById("pt-selector");
  const passages = (window.TOEFL_ACADEMIC_BANK && window.TOEFL_ACADEMIC_BANK.passages) || [];
  sel.innerHTML = passages.map(p => `
    <button class="pill ${p.id === ptCurrentId ? "active" : ""}" onclick="selectPassage('${p.id}')">${escapeHtml(p.title)}</button>
  `).join("");
}

window.selectPassage = function(id) {
  ptCurrentId = id;
  ptSubmitted = false;
  ptWrongWords = [];
  renderPassageSelector();
  startPassageTimer(150);
  renderPassageStage();
};

window.resetCurrentPassage = function() {
  ptSubmitted = false;
  ptWrongWords = [];
  startPassageTimer(150);
  renderPassageStage();
};

window.togglePassageHints = function() {
  ptShowHints = !ptShowHints;
  document.getElementById("pt-hint-toggle").textContent = ptShowHints ? "中文提示：开" : "中文提示：关";
  document.querySelectorAll(".c-hint-chip").forEach(el => {
    el.style.display = ptShowHints ? "inline" : "none";
  });
};

function startPassageTimer(seconds) {
  if (ptTimerInterval) clearInterval(ptTimerInterval);
  ptSecondsLeft = seconds;
  updatePassageTimerUI();
  ptTimerInterval = setInterval(() => {
    if (ptSubmitted) {
      clearInterval(ptTimerInterval);
      return;
    }
    if (ptSecondsLeft > 0) {
      ptSecondsLeft--;
      updatePassageTimerUI();
    } else {
      clearInterval(ptTimerInterval);
    }
  }, 1000);
}

function updatePassageTimerUI() {
  const el = document.getElementById("pt-timer");
  if (!el) return;
  const m = String(Math.floor(ptSecondsLeft / 60)).padStart(2, "0");
  const s = String(ptSecondsLeft % 60).padStart(2, "0");
  el.textContent = `${m}:${s}`;
  el.className = `tag tabular ${ptSecondsLeft <= 30 ? "tag-rose" : "tag-blue"}`;
}

function renderPassageStage() {
  const stage = document.getElementById("pt-stage");
  const passages = (window.TOEFL_ACADEMIC_BANK && window.TOEFL_ACADEMIC_BANK.passages) || [];
  const p = passages.find(x => x.id === ptCurrentId) || passages[0];
  if (!p || !stage) return;

  let blankIdx = 0;
  const htmlPassage = escapeHtml(p.text).replace(/\{\{([a-zA-Z]+)\}\}/g, (_, word) => {
    blankIdx++;
    const { prefix, suffix } = splitCWord(word);
    const meta = p.blanks[word] || { tag: "nawl", meaning: "" };
    return `<span class="c-blank-wrap" data-word="${word}" data-idx="${blankIdx}">` +
      `<span class="c-prefix">${prefix}</span>` +
      `<input type="text" class="c-input" data-word="${word}" data-prefix="${prefix}" autocomplete="off" spellcheck="false" maxlength="${suffix.length + 4}" style="width:${Math.max(suffix.length + 1, 3)}ch;" placeholder="${"_".repeat(suffix.length)}" />` +
      `<span class="c-hint-chip" style="display:${ptShowHints ? "inline" : "none"};">${escapeHtml(meta.meaning)}</span>` +
      `</span>`;
  });

  stage.innerHTML = `
    <div style="font-size:13px;color:var(--text-muted);margin-bottom:12px;">
      ${escapeHtml(p.topic)} · 建议限时 <strong>2分30秒</strong>（对齐阅读 Part 1 实战配速）
    </div>
    <div class="passage-box">${htmlPassage}</div>
    <div class="passage-actions">
      <div style="font-size:13px;color:var(--text-muted);">提示：按 <code>Tab</code> 键可快速跳到下一个空</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn btn-primary" id="btn-submit-passage" onclick="submitPassage()">提交本篇并批改</button>
      </div>
    </div>
    <div id="pt-result-box" style="margin-top:18px;"></div>
  `;
}

window.submitPassage = function() {
  if (ptSubmitted) return;
  ptSubmitted = true;
  if (ptTimerInterval) clearInterval(ptTimerInterval);

  const passages = (window.TOEFL_ACADEMIC_BANK && window.TOEFL_ACADEMIC_BANK.passages) || [];
  const p = passages.find(x => x.id === ptCurrentId);
  const inputs = document.querySelectorAll("#pt-stage .c-input");
  let correctCount = 0;
  const rows = [];
  ptWrongWords = [];

  inputs.forEach((inp, i) => {
    const target = inp.dataset.word;
    const prefix = inp.dataset.prefix;
    const typed = inp.value.trim();
    const userFull = prefix + typed;
    const isOk = userFull.toLowerCase() === target.toLowerCase();
    const wrap = inp.closest(".c-blank-wrap");
    wrap.classList.add(isOk ? "correct" : "wrong");
    inp.disabled = true;

    const meta = (p && p.blanks[target]) || { tag: "nawl", meaning: "" };
    if (isOk) {
      correctCount++;
    } else {
      ptWrongWords.push({ target, meta });
    }
    const safeWordAttr = escapeHtml(target).replace(/'/g, "&#39;");
    rows.push(`
      <tr>
        <td class="tabular">#${i + 1}</td>
        <td><span class="tag ${meta.tag === "missed" ? "tag-rose" : "tag-sky"}">${meta.tag === "missed" ? "历史错词" : "NAWL/AWL 5.0"}</span></td>
        <td class="${isOk ? "ans-right" : "ans-wrong"}">${escapeHtml(typed ? userFull : prefix + "___")}</td>
        <td class="ans-right">
          <span style="display:inline-flex;align-items:center;gap:6px;">
            ${escapeHtml(target)}
            <button type="button" class="speak-btn speak-btn-sm" onclick="speakText('${safeWordAttr}', this, 0.9)" title="发音">${SPEAKER_ICON_SVG}</button>
          </span>
        </td>
        <td style="color:var(--text-secondary);">${escapeHtml(meta.meaning)}</td>
      </tr>
    `);
  });

  const usedSec = Math.max(0, 150 - ptSecondsLeft);
  const um = Math.floor(usedSec / 60);
  const us = String(usedSec % 60).padStart(2, "0");

  document.getElementById("pt-result-box").innerHTML = `
    <div class="wt-feedback ${correctCount >= 8 ? "ok" : "err"}" style="margin-bottom:14px;">
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
        <div>
          <strong style="font-size:16px;">批改结果：${correctCount} / ${inputs.length}（用时 ${um}m ${us}s）</strong>
          <div style="font-size:13px;color:var(--text-secondary);margin-top:4px;">
            ${correctCount >= 8 ? "稳过托福 5.0 完形正确率与配速标准！" : "把下面拼错的词一键收入生词本，重点留意词尾拼写与词性。"}
          </div>
        </div>
        ${ptWrongWords.length > 0 ? `<button class="btn btn-primary btn-sm" onclick="savePassageWrongsToVault()">将本次 ${ptWrongWords.length} 个错词一键收入生词本</button>` : ""}
      </div>
    </div>
    <div class="table-wrap">
      <table>
        <thead>
          <tr><th>空位</th><th>词源</th><th>你的拼写</th><th>正确答案</th><th>释义</th></tr>
        </thead>
        <tbody>${rows.join("")}</tbody>
      </table>
    </div>
  `;
};

window.savePassageWrongsToVault = function() {
  const bankWords = getAllAcademicWords();
  ptWrongWords.forEach(({ target, meta }) => {
    const found = bankWords.find(w => w.word.toLowerCase() === target.toLowerCase());
    addSingleWordToVault({
      word: target,
      pos: found ? found.pos : "",
      meaning: found ? found.meaning : meta.meaning,
      example: found ? found.example : "",
      exampleZh: found ? found.exampleZh : "",
      sourceLabel: "短文完形训练"
    });
  });
  alert(`已将 ${ptWrongWords.length} 个错词加入/标星至「重点生词本」！`);
};

function renderOpenSourceCards() {
  const el = document.getElementById("open-source-cards");
  if (!el || !window.TOEFL_ACADEMIC_BANK) return;
  el.innerHTML = window.TOEFL_ACADEMIC_BANK.sources.map(s => `
    <div style="background:var(--bg-surface-2);border:1px solid var(--border-subtle);border-radius:12px;padding:16px;">
      <div style="font-weight:600;color:#ffffff;margin-bottom:6px;">${escapeHtml(s.name)}</div>
      <p style="font-size:13px;color:var(--text-secondary);margin-bottom:10px;">${escapeHtml(s.desc)}</p>
      <a href="${s.url}" target="_blank" rel="noopener" style="font-size:13px;color:var(--accent-blue);text-decoration:none;">访问开源词表主页 →</a>
    </div>
  `).join("");
}

window.importExternalWordlist = function(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const text = String(reader.result || "").trim();
    const added = [];
    try {
      if (file.name.endsWith(".json")) {
        const arr = JSON.parse(text);
        if (Array.isArray(arr)) {
          arr.forEach(item => {
            if (typeof item === "string" && /^[a-zA-Z]{4,}$/.test(item.trim())) {
              added.push({ word: item.trim(), pos: "", meaning: "导入学术词", field: "外部导入" });
            } else if (item && item.word) {
              added.push({ word: String(item.word).trim(), pos: item.pos || "", meaning: item.meaning || "导入学术词", field: "外部导入" });
            }
          });
        }
      } else {
        text.split(/\r?\n/).forEach(line => {
          const parts = line.split(/[,\t]/).map(s => s.trim());
          if (parts[0] && /^[a-zA-Z]{4,}$/.test(parts[0])) {
            added.push({ word: parts[0], pos: parts[2] || "", meaning: parts[1] || "导入学术词", field: "外部导入" });
          }
        });
      }
      if (added.length > 0) {
        state.extraAcademic = [...(state.extraAcademic || []), ...added];
        saveState();
        alert(`成功导入 ${added.length} 个学术词进入「完形拼写训练」词库！`);
        startWordDrill();
      } else {
        alert("未识别到有效英文单词（支持每行 word,中文释义 或 JSON 数组）。");
      }
    } catch {
      alert("解析文件失败，请确认格式为 CSV / TXT / JSON。");
    }
  };
  reader.readAsText(file);
};

function initCTestLab() {
  // 模式切换
  document.querySelectorAll("#ctest-mode-switch .pill").forEach(btn => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.mode;
      document.querySelectorAll("#ctest-mode-switch .pill").forEach(b => b.classList.toggle("active", b === btn));
      document.getElementById("ctest-word-view").style.display = mode === "word" ? "block" : "none";
      document.getElementById("ctest-passage-view").style.display = mode === "passage" ? "block" : "none";
      if (mode === "passage" && !ptSubmitted) {
        renderPassageSelector();
        renderPassageStage();
        startPassageTimer(150);
      }
    });
  });

  // 单题词源切换
  document.querySelectorAll("#wt-pool-pills .pill").forEach(pill => {
    pill.addEventListener("click", () => {
      wtPool = pill.dataset.pool;
      document.querySelectorAll("#wt-pool-pills .pill").forEach(p => p.classList.toggle("active", p === pill));
      startWordDrill();
    });
  });

  // 回车跳下一题
  document.addEventListener("keydown", e => {
    const ctestActive = document.getElementById("panel-ctest").classList.contains("active");
    const wordViewVisible = document.getElementById("ctest-word-view").style.display !== "none";
    if (ctestActive && wordViewVisible && wtLastResult && e.key === "Enter") {
      e.preventDefault();
      nextWordQuestion();
    }
  });

  renderOpenSourceCards();
  renderPassageSelector();
  startWordDrill();
}

function applyHashRoute() {
  const hash = window.location.hash.replace(/^#/, "");
  if (!hash) return;
  const tabName = hash === "ctest-passage" ? "ctest" : hash;
  const tabBtn = document.querySelector(`.nav-tab[data-tab="${tabName}"]`);
  if (tabBtn) tabBtn.click();
  if (hash === "ctest-passage") {
    const passageBtn = document.querySelector('#ctest-mode-switch .pill[data-mode="passage"]');
    if (passageBtn) passageBtn.click();
  }
}

// ---------------- Init ----------------
document.addEventListener("DOMContentLoaded", () => {
  initTabs();
  initSimulator();
  initVocabControls();
  renderOverview();
  renderDiagnostic();
  renderRoadmap();
  renderVocab();
  initCTestLab();
  applyHashRoute();

  document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
    backdrop.addEventListener("click", e => {
      if (e.target === backdrop) closeModals();
    });
  });
});
