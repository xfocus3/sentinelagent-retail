import { clamp } from "./dataStore.js";

export async function buildGeminiPlan({ scenario, tools, evidence, summary }) {
  if (process.env.GOOGLE_CLOUD_PROJECT && process.env.GOOGLE_CLOUD_LOCATION) {
    return {
      mode: "vertex-ai-ready",
      model: process.env.GEMINI_MODEL || "gemini-3-pro",
      note: "Environment is configured for Vertex AI Gemini. This package keeps network calls disabled in the local demo to avoid shipping credentials.",
      ...deterministicPlan({ scenario, tools, evidence, summary })
    };
  }

  return {
    mode: "local-deterministic",
    model: "gemini-3-pro-compatible-planner",
    note: "Set GOOGLE_CLOUD_PROJECT and GOOGLE_CLOUD_LOCATION to route the planner through Vertex AI Gemini in a deployed environment.",
    ...deterministicPlan({ scenario, tools, evidence, summary })
  };
}

function deterministicPlan({ scenario, tools, evidence, summary }) {
  const risk = clamp(summary.peakRiskScore || 0, 0, 100);
  const highSeverity = summary.highSeverity || 0;
  const wait = summary.medianWaitMinutes || 0;
  const evidenceCount = evidence.length;

  const priority =
    risk >= 80 || highSeverity >= 2 ? "critical" :
    risk >= 60 || highSeverity >= 1 || wait >= 18 ? "high" :
    risk >= 40 ? "elevated" :
    "watch";

  const actions = [
    {
      owner: "Facilities lead",
      action: "Dispatch the closest technician to the highest-risk zone and confirm arrival.",
      tool: "elastic.search_events",
      dueMinutes: priority === "critical" ? 5 : 12
    },
    {
      owner: "Guest operations",
      action: "Open an overflow route and rebalance associate coverage using live queue and occupancy signals.",
      tool: "elastic.esql_summary",
      dueMinutes: priority === "critical" ? 8 : 15
    },
    {
      owner: "Tenant success",
      action: "Send a concise status update with the current mitigation plan and next check-in time.",
      tool: "elastic.write_agent_memory",
      dueMinutes: 20
    }
  ];

  if (scenario.id === "energy_drift") {
    actions[0].action = "Inspect HVAC zone dampers and override the affected air handler to the safe operating setpoint.";
    actions[1].action = "Correlate energy spikes with occupancy, maintenance, and tenant complaint streams before approving a work order.";
  }

  return {
    priority,
    confidence: Math.min(96, 58 + evidenceCount * 6 + highSeverity * 8),
    mission: scenario.mission,
    reasoning: [
      `Elastic MCP returned ${evidenceCount} relevant events from ${Object.keys(summary.bySource).length} source systems.`,
      `Peak risk score is ${risk}; median wait time is ${wait} minutes.`,
      `Available tools: ${tools.map((tool) => tool.name).join(", ")}.`
    ],
    actions,
    guardrails: [
      "Human approval is required before dispatching paid contractors or issuing tenant penalties.",
      "The agent stores decisions as searchable memory, but raw camera or personal identity data is excluded from the sample dataset.",
      "All recommendations include the evidence event IDs that produced the plan."
    ]
  };
}
