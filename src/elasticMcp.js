import { readJson, median } from "./dataStore.js";

const toolDescriptions = [
  {
    name: "elastic.search_events",
    description: "Search retail observability events by scenario, zone, source, severity, or free-text query."
  },
  {
    name: "elastic.esql_summary",
    description: "Aggregate events into ES|QL-like rollups for risk, wait time, energy, and staffing signals."
  },
  {
    name: "elastic.write_agent_memory",
    description: "Store the final agent decision as retrievable memory for future incidents."
  }
];

export async function listTools() {
  return toolDescriptions;
}

export async function callElasticTool(name, args = {}) {
  if (name === "elastic.search_events") {
    return searchEvents(args);
  }
  if (name === "elastic.esql_summary") {
    return summarizeEvents(args);
  }
  if (name === "elastic.write_agent_memory") {
    return writeMemory(args);
  }
  throw new Error(`Unknown Elastic MCP tool: ${name}`);
}

async function searchEvents({ scenarioId, query = "", severity, source, zone } = {}) {
  const { events } = await readJson("data/retail_events.json");
  const terms = String(query)
    .toLowerCase()
    .split(/\s+/)
    .map((term) => term.trim())
    .filter(Boolean);
  return events.filter((event) => {
    if (scenarioId && event.scenarioId !== scenarioId) return false;
    if (severity && event.severity !== severity) return false;
    if (source && event.source !== source) return false;
    if (zone && event.zone !== zone) return false;
    if (!terms.length) return true;
    const haystack = [
      event.title,
      event.detail,
      event.zone,
      event.source,
      ...(event.tags || [])
    ].join(" ").toLowerCase();
    return terms.some((term) => haystack.includes(term));
  });
}

async function summarizeEvents({ scenarioId } = {}) {
  const events = await searchEvents({ scenarioId });
  const byZone = new Map();
  const bySource = new Map();
  const waitTimes = [];
  const riskSignals = [];

  for (const event of events) {
    byZone.set(event.zone, (byZone.get(event.zone) || 0) + 1);
    bySource.set(event.source, (bySource.get(event.source) || 0) + 1);
    if (typeof event.metrics?.waitMinutes === "number") {
      waitTimes.push(event.metrics.waitMinutes);
    }
    if (typeof event.metrics?.riskScore === "number") {
      riskSignals.push(event.metrics.riskScore);
    }
  }

  return {
    count: events.length,
    highSeverity: events.filter((event) => event.severity === "high").length,
    mediumSeverity: events.filter((event) => event.severity === "medium").length,
    byZone: Object.fromEntries([...byZone.entries()].sort()),
    bySource: Object.fromEntries([...bySource.entries()].sort()),
    medianWaitMinutes: median(waitTimes),
    peakRiskScore: riskSignals.length ? Math.max(...riskSignals) : 0,
    mcpEndpointMode: process.env.ELASTIC_MCP_ENDPOINT ? "external" : "local-sample"
  };
}

async function writeMemory({ scenarioId, summary, actions } = {}) {
  return {
    accepted: Boolean(scenarioId && summary),
    scenarioId,
    memoryKey: `sentinelagent:${scenarioId || "unknown"}:${Date.now()}`,
    summary,
    actionCount: Array.isArray(actions) ? actions.length : 0,
    storageMode: process.env.ELASTIC_MCP_ENDPOINT ? "elastic-index" : "ephemeral-demo"
  };
}
