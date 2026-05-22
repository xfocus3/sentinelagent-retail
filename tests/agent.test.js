import test from "node:test";
import assert from "node:assert/strict";

import { runRetailAgent, loadScenarios } from "../src/agent.js";
import { callElasticTool, listTools } from "../src/elasticMcp.js";

test("loads the two retail scenarios", async () => {
  const scenarios = await loadScenarios();
  assert.equal(scenarios.length, 2);
  assert.equal(scenarios[0].track, "Elastic");
});

test("Elastic MCP search filters events by scenario and query", async () => {
  const events = await callElasticTool("elastic.search_events", {
    scenarioId: "mall_surge",
    query: "crowd"
  });
  assert.ok(events.length >= 2);
  assert.ok(events.every((event) => event.scenarioId === "mall_surge"));
});

test("Elastic MCP summary computes decision signals", async () => {
  const summary = await callElasticTool("elastic.esql_summary", {
    scenarioId: "mall_surge"
  });
  assert.equal(summary.highSeverity, 2);
  assert.equal(summary.peakRiskScore, 91);
  assert.equal(summary.bySource.occupancy, 1);
});

test("agent creates an actionable Gemini-compatible plan", async () => {
  const result = await runRetailAgent("mall_surge");
  const toolNames = (await listTools()).map((tool) => tool.name);
  assert.equal(result.plan.priority, "critical");
  assert.ok(result.plan.confidence >= 80);
  assert.equal(result.plan.actions.length, 3);
  assert.ok(toolNames.includes("elastic.esql_summary"));
  assert.ok(result.memory.accepted);
});

test("energy drift plan changes the facilities action", async () => {
  const result = await runRetailAgent("energy_drift");
  assert.match(result.plan.actions[0].action, /HVAC|damper|air handler/i);
  assert.ok(result.evidence.some((event) => event.source === "hvac"));
});
