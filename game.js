"use strict";

const byId = (id) => document.getElementById(id);
const screens = document.querySelectorAll("main > .screen");
const evidenceById = new Map(caseData.evidence.map((item) => [item.id, item]));
const found = new Set();
const dialog = byId("evidence-dialog");
const form = byId("answers");
let actIndex = 0;
let reasoningStep = 0;
const groups = ['q1', 'reasons', 'q2'];
let activeEvidence = null;

function showScreen(id) {
  screens.forEach((screen) => { screen.hidden = screen.id !== id; });
  byId(id).querySelector("h1, h2").focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function addText(parent, tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  parent.append(node);
  return node;
}

function characterPortrait(name) {
  const figure = document.createElement("figure");
  figure.className = "character-portrait";
  figure.dataset.character = name;
  const image = document.createElement("img");
  image.src = "assets/" + name + ".png";
  image.alt = name;
  figure.append(image);
  return figure;
}

function showAct() {
  const act = caseData.acts[actIndex];
  byId("act-title").textContent = act.title;
  const art = byId("scene-art");
  art.src = "assets/" + act.image;
  art.alt = act.title + "的劇情插畫";
  const caption = byId("scene-time");
  caption.textContent = act.caption;
  caption.hidden = !act.caption;
  const panel = byId("act-lines");
  panel.replaceChildren();
  panel.classList.toggle("story-chat", act.image === "被經理拒絕.png");
  for (const [speaker, moment, line] of act.beats) {
    const row = document.createElement("article");
    row.className = "comic-line";
    if (speaker === "旁白") row.classList.add("narration");
    else {
      row.dataset.speaker = speaker;
      row.append(characterPortrait(speaker));
    }
    const bubble = document.createElement("div");
    if (speaker !== "旁白" && moment) addText(bubble, "strong", moment);
    addText(bubble, "p", line);
    row.append(bubble);
    panel.append(row);
  }
  panel.scrollTop = 0;
  byId("previous-act").disabled = actIndex === 0;
  byId("next").textContent = act.next;
}

function openInvestigation() {
  showScreen("investigation");
}

function renderDocument(item) {
  const card = document.createElement("article");
  card.className = "document document-" + item.id.toLowerCase();
  const labels = {
    E01: "日日旺股份有限公司｜出勤紀錄",
    E02: "日日旺工作群組",
    E03: "牛角便利商店｜發票存根",
    E04: "事故及行車影像摘要",
    E05: "通勤路線比較與診斷資料"
  };
  addText(card, "h3", labels[item.id]);
  if (item.id === "E02") {
    for (const line of item.doc.split(/\n|(?=\d{2}:\d{2} )/).filter(Boolean)) {
      const row = addText(card, "p", "");
      const split = line.indexOf("：");
      addText(row, "strong", line.slice(0, split));
      addText(row, "span", line.slice(split + 1));
    }
    return card;
  }
  if (item.id === "E05") {
    card.classList.add("commute-medical");
    const sections = [
      "通勤路線比較",
      "尚待確認的事實",
      "醫療及薪資資料"
    ];
    const paragraphs = item.doc.split(/(?<=；)(?=住處)|(?<=。)(?=診斷)/);
    paragraphs.forEach((paragraph, index) => {
      const section = document.createElement("section");
      addText(section, "h4", sections[index]);
      if (index === 0) {
        const comparison = document.createElement("div");
        comparison.className = "commute-comparison";
        for (const route of paragraph.match(/[^；]+；?/g)) addText(comparison, "p", route);
        section.append(comparison);
      } else {
        addText(section, "p", paragraph);
      }
      card.append(section);
    });
    return card;
  }
  const parts = item.doc.split(/(?<=[。；])/).map((line) => line.trim()).filter(Boolean);
  for (const part of parts) addText(card, "p", part);
  return card;
}

function updateEvidenceProgress() {
  byId("count").textContent = found.size + " / " + evidenceById.size;
  const complete = found.size === evidenceById.size;
  byId("unlock").disabled = !complete;
  byId("lock-note").hidden = complete;
  document.querySelectorAll("[data-evidence]").forEach((button) => {
    const collected = found.has(button.dataset.evidence);
    button.classList.toggle("collected", collected);
    button.dataset.collected = String(collected);
    const item = evidenceById.get(button.dataset.evidence);
    button.setAttribute("aria-label", item.place + "｜" + item.title + (collected ? "（已收集）" : ""));
  });
}

function openEvidence(id, fromBook = false) {
  const item = evidenceById.get(id);
  activeEvidence = id;
  dialog.classList.remove("notebook-mode");
  byId("evidence-title").textContent = [id, item.place, item.title].join("｜");
  const content = byId("evidence-content");
  content.replaceChildren();
  content.append(renderDocument(item));
  for (const [speaker, line] of item.quotes) {
    const quote = document.createElement("div");
    quote.className = "quote";
    quote.append(characterPortrait(speaker));
    addText(quote, "p", "「" + line + "」");
    content.append(quote);
  }
  byId("collect").hidden = found.has(id);
  byId("back-book").hidden = !fromBook;
  showEvidenceDialog(content);
}

function showEvidenceDialog(content) {
  if (!dialog.open) dialog.showModal();
  else byId("close-evidence").focus({ preventScroll: true });
  content.scrollTop = 0;
}

function openBook() {
  dialog.classList.add("notebook-mode");
  byId("evidence-title").textContent = "證據簿｜" + found.size + " / " + evidenceById.size;
  const content = byId("evidence-content");
  content.replaceChildren();
  const cover = document.createElement("div");
  cover.className = "fak-note notebook-cover";
  cover.append(characterPortrait("法克"));
  addText(cover, "p", "「把找到的線索攤開來，推理時隨時回來查。」");
  content.append(cover);
  if (!found.size) {
    addText(content, "p", "證據簿還是空的。從調查地圖開啟證據，再收進證據簿。");
  } else {
    const list = document.createElement("ul");
    list.className = "notebook-list";
    for (const item of caseData.evidence.filter(({ id }) => found.has(id))) {
      const li = document.createElement("li");
      const button = addText(li, "button", item.id + "｜" + item.title);
      button.type = "button";
      button.className = "secondary";
      button.addEventListener("click", () => openEvidence(item.id, true));
      list.append(li);
    }
    content.append(list);
  }
  byId("collect").hidden = true;
  byId("back-book").hidden = true;
  showEvidenceDialog(content);
}

const cardLabels = {
  q1: { yes: ["＋", "通勤仍有關"], no: ["−", "通勤可能中斷"], unsure: ["？", "先保留判斷"] },
  reasons: {
    R01: ["◷", "十五分鐘"], R02: ["▣", "晚餐被耽擱"], R03: ["◇", "只買便當和水"],
    R04: ["↗", "朝家裡騎"], R05: ["↝", "多走 700 公尺"], R06: ["↩", "尚未回到原路"],
    R07: ["？", "替代地點待查"], R08: ["▧", "打卡後的界線"]
  },
  q2: { no: ["−", "公司沒有過失"], yes: ["＝", "比照保險認定"], separate: ["⇄", "兩件事分開看"] }
};

function addOptions(group, options, type) {
  const grid = byId(group).querySelector(".card-grid");
  for (const [index, [value, text]] of options.entries()) {
    const label = document.createElement("label");
    label.className = "option";
    const input = document.createElement("input");
    input.type = type;
    input.name = group;
    input.value = value;
    label.append(input);
    const [icon, title] = cardLabels[group][value];
    addText(label, "span", icon).setAttribute("aria-hidden", "true");
    addText(label, "strong", title);
    addText(label, "p", text);
    if (group === "reasons") {
      const [, evidenceId] = caseData.reasons.find(([id]) => id === value);
      addText(label, "small", evidenceId === "無" ? value : value + " · " + evidenceId);
    } else {
      addText(label, "small", ["A", "B", "C"][index]);
    }
    grid.append(label);
  }
}

function showStep(step, moveFocus = true) {
  reasoningStep = step;
  byId("step-guide").textContent = [
    "「先想想，這段路還算通勤嗎？」",
    "「哪幾份線索支持你的判斷？把理由挑出來。」",
    "「現在換個角度，看看公司可能有哪些責任。」"
  ][step];
  groups.forEach((group, index) => { byId(group).hidden = index !== step; });
  document.querySelectorAll(".step-track li").forEach((item, index) => {
    if (index === step) item.setAttribute("aria-current", "step");
    else item.removeAttribute("aria-current");
  });
  byId("error").textContent = "";
  byId("back-step").hidden = step === 0;
  byId("extra-panel").hidden = step !== groups.length - 1;
  byId("step-next").textContent = step === groups.length - 1 ? "交給法克分析" : "下一步";
  if (moveFocus) {
    const legend = byId(groups[step]).querySelector("legend");
    legend.tabIndex = -1;
    legend.focus();
    window.scrollTo(0, 0);
  }
}

function renderFeedback({ q1, q2, reason_ids: ids }) {
  const feedback = byId("feedback");
  feedback.replaceChildren();
  const picked = caseData.reasons.filter(([id]) => ids.includes(id) && id !== "R08");
  const strong = picked.length
    ? "「你留意到" + picked.slice(0, 2).map(([id, evidence]) => "「" + cardLabels.reasons[id][1] + "」（" + evidence + "）").join("、") + "。把這些線索放回時間軸，判斷會更有根據。」"
    : "「打卡是時間線索。還得看看當時走哪條路、為什麼繞道。」";
  const topics = [
    ["R02", "R03", "工作訊息和發票能幫你釐清為什麼要在回家途中買晚餐（E02、E03）。"],
    ["R04", "R06", "事故紀錄同時說明牛牛朝住處方向行駛，卻還沒回到平常道路（E04）。"],
    ["R05", "R07", "記得比較多走的距離，以及是否有更近還營業的商店（E05）。"]
  ];
  const missed = topics.find(([a, b]) => !ids.includes(a) || !ids.includes(b));
  const next = missed ? missed[2] : "你已把用餐、返家方向與替代地點放進考量。下一步仍要保留待查的事實。";
  const insuranceFeedback = {
    yes: "你看出這趟仍可能算通勤。記得一起衡量尚未回到原路及替代商店未查明的疑點。",
    no: "你質疑繞道後的通勤關聯。再把購餐的必要性與買完朝住處行駛的線索一起衡量。",
    unsure: "保留判斷有道理。可以再核對繞道的必要性、回家方向及事故位置。"
  };
  const employerFeedback = {
    no: "公司沒造成車禍，仍可能負補償責任。還要另外判斷這場事故是否在補償範圍。",
    yes: "即使職災保險成立，公司是否須補償仍要另外判斷。",
    separate: "你把職災保險和雇主補償分開判斷，抓到了本案的重要區別。"
  };
  for (const [title, line] of [
    ["你的判斷", insuranceFeedback[q1] + " " + employerFeedback[q2]],
    ["你掌握的線索", strong],
    ["再看一眼", "「" + (ids.includes("R08") ? "打卡下班不會自動排除職災。 " : "") + next + "」"]
  ]) {
    const note = document.createElement("div");
    addText(note, "h4", title);
    addText(note, "p", line);
    feedback.append(note);
  }
}

function setAnalysisStatus(label, notice) {
  byId("analysis-status").textContent = label;
  byId("analysis-notice").textContent = notice;
}

function showResult(answers) {
  const summary = byId("summary");
  summary.replaceChildren();
  addText(summary, "li", "通勤職災保險｜" + new Map(caseData.q1).get(answers.q1));
  for (const id of answers.reason_ids) {
    const [, evidenceId, text] = caseData.reasons.find(([reasonId]) => reasonId === id);
    addText(summary, "li", "理由｜" + text + (evidenceId === "無" ? "" : "（" + evidenceId + "）"));
  }
  addText(summary, "li", "雇主補償｜" + new Map(caseData.q2).get(answers.q2));
  if (answers.extra) addText(summary, "li", "補充｜" + answers.extra);
  renderFeedback(answers);
  setAnalysisStatus("離線教學解析，非即時 AI 分析", "依本次答案、勾選理由及相關證據套用固定提示。");
  showScreen("result");
}

addOptions("q1", caseData.q1, "radio");
addOptions("q2", caseData.q2, "radio");
addOptions("reasons", caseData.reasons.map(([id, , text]) => [id, text]), "checkbox");
for (const paragraph of caseData.analysis) {
  const separator = paragraph.indexOf("：");
  const panel = document.createElement("article");
  panel.className = "panel";
  addText(panel, "h3", paragraph.slice(0, separator).replace("（結算後才顯示）", ""));
  addText(panel, "p", paragraph.slice(separator + 1));
  byId("analysis").append(panel);
}
for (const { id, title, source, url } of caseData.legal) {
  const li = document.createElement("li");
  const link = addText(li, "a", id + "｜" + title + " — " + source);
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  byId("sources").append(li);
}

byId("help").addEventListener("click", () => byId("guide").showModal());
byId("start").addEventListener("click", () => {
  actIndex = 0;
  showAct();
  showScreen("story");
});
byId("previous-act").addEventListener("click", () => {
  if (actIndex === 0) return;
  actIndex -= 1;
  showAct();
  byId("act-title").focus({ preventScroll: true });
  window.scrollTo(0, 0);
});
byId("next").addEventListener("click", () => {
  if (actIndex === caseData.acts.length - 1) {
    openInvestigation();
    return;
  }
  actIndex += 1;
  showAct();
  byId("act-title").focus({ preventScroll: true });
  window.scrollTo(0, 0);
});
document.querySelectorAll("[data-evidence]").forEach((button) => {
  button.addEventListener("click", () => openEvidence(button.dataset.evidence));
});
byId("notebook").addEventListener("click", openBook);
byId("review").addEventListener("click", openBook);
byId("back-book").addEventListener("click", openBook);
byId("close-evidence").addEventListener("click", () => dialog.close());
byId("collect").addEventListener("click", () => {
  if (!evidenceById.has(activeEvidence)) return;
  found.add(activeEvidence);
  updateEvidenceProgress();
  dialog.close();
});
byId("unlock").addEventListener("click", () => {
  if (found.size === evidenceById.size) showScreen("timeline");
});
byId("revisit").addEventListener("click", () => showScreen("investigation"));
byId("reason").addEventListener("click", () => {
  if (found.size !== evidenceById.size) return;
  showStep(0, false);
  showScreen("reasoning");
});
byId("back-step").addEventListener("click", () => {
  if (reasoningStep > 0) showStep(reasoningStep - 1);
});
form.addEventListener("input", () => { byId("error").textContent = ""; });
byId("extra").addEventListener("input", (event) => {
  byId("extra-count").textContent = event.target.value.length + " / 100 字";
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (found.size !== evidenceById.size) return;
  const data = new FormData(form);
  const q1 = data.get("q1");
  const q2 = data.get("q2");
  const reason_ids = data.getAll("reasons");
  const extra = data.get("extra").trim();
  const missing = [
    [!new Map(caseData.q1).has(q1), "q1", "請選擇通勤職災保險的判斷。"],
    [!reason_ids.length || reason_ids.some((id) => !caseData.reasons.some(([reasonId]) => reasonId === id)), "reasons", "請至少勾選一項理由。"],
    [!new Map(caseData.q2).has(q2), "q2", "請選擇雇主補償的判斷。"],
    [extra.length > 100, "extra", "補充說明最多 100 字。"]
  ].find(([invalid, group]) => invalid && (reasoningStep === 2 || group === groups[reasoningStep]));
  if (missing) {
    const [, group, message] = missing;
    const step = group === "extra" ? 2 : groups.indexOf(group);
    if (step !== reasoningStep) showStep(step);
    if (group === "extra") byId("extra-panel").open = true;
    byId("error").textContent = message;
    const field = byId(group);
    (field.querySelector("input") || field).focus();
    return;
  }
  if (reasoningStep < groups.length - 1) {
    showStep(reasoningStep + 1);
    return;
  }
  byId("error").textContent = "";
  showResult({ q1, reason_ids, q2, extra, evidence_ids: [...found] });
});
byId("restart").addEventListener("click", () => {
  byId("step-next").disabled = false;
  found.clear();
  actIndex = 0;
  showStep(0, false);
  byId("extra-panel").open = false;
  activeEvidence = null;
  form.reset();
  byId("error").textContent = "";
  byId("extra-count").textContent = "0 / 100 字";
  byId("summary").replaceChildren();
  updateEvidenceProgress();
  showScreen("home");
});

updateEvidenceProgress();
