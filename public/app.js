const state = {
  scenarios: [],
  selected: "mall_surge",
  result: null
};

const els = {
  scenarioSet: document.querySelector("#scenario-set"),
  runButton: document.querySelector("#run-agent"),
  runtimeMode: document.querySelector("#runtime-mode"),
  priority: document.querySelector("#kpi-priority"),
  confidence: document.querySelector("#kpi-confidence"),
  evidence: document.querySelector("#kpi-evidence"),
  wait: document.querySelector("#kpi-wait"),
  missionTitle: document.querySelector("#mission-title"),
  missionCopy: document.querySelector("#mission-copy"),
  generatedAt: document.querySelector("#generated-at"),
  actionList: document.querySelector("#action-list"),
  zoneChart: document.querySelector("#zone-chart"),
  sourceTags: document.querySelector("#source-tags"),
  evidenceList: document.querySelector("#evidence-list"),
  memoryStorage: document.querySelector("#memory-storage"),
  memoryKey: document.querySelector("#memory-key"),
  guardrails: document.querySelector("#guardrails")
};

function chip(text, tone = "") {
  const span = document.createElement("span");
  span.className = `chip ${tone}`.trim();
  span.textContent = text;
  return span;
}

function setLoading(isLoading) {
  els.runButton.disabled = isLoading;
  els.runButton.textContent = isLoading ? "Running..." : "Run agent";
  if (isLoading) {
    els.missionCopy.classList.add("skeleton");
    els.missionCopy.textContent = "Loading";
  }
}

function renderScenarioButtons() {
  els.scenarioSet.replaceChildren();
  for (const scenario of state.scenarios) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = scenario.name;
    button.setAttribute("aria-pressed", String(scenario.id === state.selected));
    button.addEventListener("click", () => {
      state.selected = scenario.id;
      renderScenarioButtons();
      runAgent();
    });
    els.scenarioSet.append(button);
  }
}

function renderKpis(result) {
  els.priority.textContent = result.plan.priority;
  els.confidence.textContent = `${result.plan.confidence}%`;
  els.evidence.textContent = String(result.evidence.length);
  els.wait.textContent = `${result.summary.medianWaitMinutes} min`;
  els.runtimeMode.textContent = result.deployment.elasticMcpEndpoint === "configured"
    ? "External Elastic MCP"
    : "Local Elastic sample";
}

function renderPlan(result) {
  els.missionTitle.textContent = result.scenario.name;
  els.missionCopy.classList.remove("skeleton");
  els.missionCopy.textContent = result.scenario.mission;
  els.generatedAt.textContent = new Date(result.generatedAt).toLocaleString([], {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
  els.actionList.replaceChildren();

  for (const action of result.plan.actions) {
    const item = document.createElement("li");
    const card = document.createElement("div");
    card.className = "action-card";
    const owner = document.createElement("strong");
    owner.textContent = action.owner;
    const copy = document.createElement("p");
    copy.textContent = action.action;
    const meta = document.createElement("div");
    meta.className = "action-meta";
    meta.append(chip(action.tool), chip(`${action.dueMinutes} min`, action.dueMinutes <= 8 ? "danger" : "warning"));
    card.append(owner, copy, meta);
    item.append(card);
    els.actionList.append(item);
  }
}

function renderSignalMix(result) {
  els.zoneChart.replaceChildren();
  const entries = Object.entries(result.summary.byZone);
  const max = Math.max(1, ...entries.map(([, count]) => count));

  for (const [zone, count] of entries) {
    const row = document.createElement("div");
    row.className = "bar-row";
    const label = document.createElement("span");
    label.innerHTML = `<strong>${zone}</strong><em>${count} events</em>`;
    const track = document.createElement("div");
    track.className = "bar-track";
    const fill = document.createElement("div");
    fill.className = "bar-fill";
    fill.style.width = `${Math.max(12, (count / max) * 100)}%`;
    track.append(fill);
    row.append(label, track);
    els.zoneChart.append(row);
  }

  els.sourceTags.replaceChildren();
  for (const [source, count] of Object.entries(result.summary.bySource)) {
    els.sourceTags.append(chip(`${source}: ${count}`));
  }
}

function renderEvidence(result) {
  els.evidenceList.replaceChildren();
  for (const event of result.evidence) {
    const card = document.createElement("article");
    card.className = "evidence-card";
    const title = document.createElement("strong");
    title.textContent = `${event.id} - ${event.title}`;
    const detail = document.createElement("p");
    detail.textContent = event.detail;
    const meta = document.createElement("div");
    meta.className = "evidence-meta";
    meta.append(
      chip(event.zone),
      chip(event.source),
      chip(event.severity, event.severity === "high" ? "danger" : event.severity === "medium" ? "warning" : "")
    );
    card.append(title, detail, meta);
    els.evidenceList.append(card);
  }
}

function renderMemory(result) {
  els.memoryStorage.textContent = result.memory.storageMode;
  els.memoryKey.textContent = result.memory.memoryKey;
  els.guardrails.textContent = result.plan.guardrails.join(" ");
}

async function runAgent() {
  setLoading(true);
  try {
    const response = await fetch(`/api/run-agent?scenario=${encodeURIComponent(state.selected)}`);
    if (!response.ok) throw new Error(`Request failed with ${response.status}`);
    state.result = await response.json();
    renderKpis(state.result);
    renderPlan(state.result);
    renderSignalMix(state.result);
    renderEvidence(state.result);
    renderMemory(state.result);
  } catch (error) {
    els.missionCopy.classList.remove("skeleton");
    els.missionCopy.textContent = error instanceof Error ? error.message : String(error);
  } finally {
    setLoading(false);
  }
}

async function init() {
  const response = await fetch("/api/scenarios");
  const data = await response.json();
  state.scenarios = data.scenarios;
  state.selected = state.scenarios[0]?.id || state.selected;
  renderScenarioButtons();
  await runAgent();
}

els.runButton.addEventListener("click", runAgent);
init();
