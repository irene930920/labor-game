"use strict";

(() => {
  const form = byId("lab-form");
  const celebration = byId("lab-celebration");
  const completed = new Set();
  const labelByChoice = new Map(labData.choices);
  const choiceCards = {
    possible: ["保障", "M8.5 12l2.4 2.4 4.6-4.8"],
    unlikely: ["不保障", "m9 9 6 6m0-6-6 6"],
    more: ["不確定", "M9 8a3 3 0 1 1 4.2 2.8c-.8.4-1.2 1.2-1.2 2.2m0 4h.01"]
  };
  let celebrated = false;
  let currentCase;

  for (const [value] of labData.choices) {
    const card = document.createElement("label");
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "lab-choice";
    input.value = value;
    input.required = true;
    card.append(input);
    const [label, symbol] = choiceCards[value];
    const shield = value === "more" ? "" : '<path d="M12 3 5 6v5c0 4 2.2 7 7 10 4.8-3 7-6 7-10V6Z"/>';
    card.insertAdjacentHTML("beforeend", `
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor"
        stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        ${shield}<path d="${symbol}"/>
      </svg>`);
    addText(card, "strong", label);
    byId("lab-options").append(card);
  }
  document.querySelector(".lab-assumptions").textContent = labData.assumptions;

  function openLab() {
    byId("lab-progress").textContent = "已完成 " + completed.size + "/" + labData.cases.length;
    const grid = byId("lab-list");
    grid.replaceChildren();
    for (const item of labData.cases) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "lab-tile";
      const header = document.createElement("span");
      header.className = "lab-tile-header";
      const image = document.createElement("img");
      image.src = "assets/" + item.character + ".png";
      image.alt = "";
      header.append(image);
      addText(header, "strong", item.title);
      button.append(header);
      addText(button, "span", item.situation).className = "lab-tile-situation";
      addText(button, "span", completed.has(item.id) ? "✓ 已完成" : "未完成").className =
        completed.has(item.id) ? "lab-done" : "lab-tag";
      button.dataset.labCase = item.id;
      button.addEventListener("click", () => openCase(item));
      grid.append(button);
    }
    showScreen("lab");
  }

  function openCase(item) {
    currentCase = item;
    form.reset();
    form.hidden = false;
    byId("lab-answer").hidden = true;
    byId("lab-live-sources").hidden = true;
    for (const id of ["lab-status", "lab-feedback", "lab-reference", "lab-sources", "lab-citations"]) {
      byId(id).replaceChildren();
    }
    byId("lab-case-number").textContent = "挑戰 " + item.id;
    byId("lab-title").textContent = item.title;
    byId("lab-situation").textContent = item.situation;
    byId("lab-character").src = "assets/" + item.character + ".png";
    showScreen("lab-case");
  }

  function listSources(container, sources) {
    container.replaceChildren();
    for (const source of sources) {
      const li = document.createElement("li");
      const link = addText(li, "a", source.id + "｜" + source.title);
      link.href = source.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      if (source.note) addText(li, "p", source.note);
      container.append(li);
    }
  }

  function offlineFeedback(item, choice) {
    byId("lab-status").textContent = "離線教學解析，非即時 AI 分析";
    const intro = choice === "more"
      ? "保留判斷也是合理的推理起點。可以先對照題目已明示的事實，以及參考解析指出的要件。"
      : "你選擇「" + labelByChoice.get(choice) + "」"
        + (choice === item.reference_choice ? "這與本題參考方向一致。" : "可以再比對題目的關鍵事實與參考方向。");
    byId("lab-feedback").textContent = intro;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (form.hidden || !currentCase) return;
    const choice = new FormData(form).get("lab-choice");
    if (!labelByChoice.has(choice)) return;
    const item = currentCase;
    form.hidden = true;
    completed.add(item.id);
    const allDone = completed.size === labData.cases.length;
    byId("lab-finish-text").textContent = allDone ? "完成挑戰" : "挑戰下一題";
    byId("lab-finish-arrow").hidden = allDone;
    byId("lab-live-sources").hidden = true;
    byId("lab-reference").textContent = item.explanation;
    listSources(byId("lab-sources"), item.source_ids.map((id) => ({ id, ...labData.sources[id] })));
    offlineFeedback(item, choice);
    byId("lab-answer").hidden = false;
    byId("lab-ai-title").focus();
  });

  function closeLab() {
    showScreen("result");
  }

  function returnFromAnswer() {
    openLab();
    if (!celebrated && completed.size === labData.cases.length) {
      celebration.showModal();
      celebrated = true;
    }
  }

  byId("lab-enter").addEventListener("click", openLab);
  byId("lab-next").addEventListener("click", returnFromAnswer);
  byId("lab-finish").addEventListener("click", () => {
    const pending = labData.cases.filter((item) => !completed.has(item.id));
    const next = pending.find((item) => item.id > currentCase.id) ?? pending[0];
    if (next) openCase(next);
    else returnFromAnswer();
  });
  byId("lab-back").addEventListener("click", openLab);
  byId("lab-exit").addEventListener("click", closeLab);
  byId("restart").addEventListener("click", () => {
    currentCase = null;
    completed.clear();
    celebrated = false;
  });
})();

