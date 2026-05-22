import { readJson } from "./dataStore.js";
import { callElasticTool, listTools } from "./elasticMcp.js";
import { buildGeminiPlan } from "./geminiPlanner.js";

export async function loadScenarios() {
  const { scenarios } = await readJson("data/scenarios.json");
  return scenarios;
}

export async function runRetailAgent(scenarioId = "mall_surge") {
  const scenarios = await loadScenarios();
  const scenario = scenarios.find((item) => item.id === scenarioId) || scenarios[0];
  const tools = await listTools();

  const [evidence, summary] = await Promise.all([
    callElasticTool("elastic.search_events", {
      scenarioId: scenario.id,
      query: scenario.query
    }),
    callElasticTool("elastic.esql_summary", {
      scenarioId: scenario.id
    })
  ]);

  const plan = await buildGeminiPlan({ scenario, tools, evidence, summary });
  const memory = await callElasticTool("elastic.write_agent_memory", {
    scenarioId: scenario.id,
    summary: `${plan.priority} priority: ${plan.actions[0]?.action || "No action"}`,
    actions: plan.actions
  });

  return {
    generatedAt: new Date().toISOString(),
    scenario,
    tools,
    summary,
    evidence,
    plan,
    memory,
    deployment: {
      googleCloud: Boolean(process.env.GOOGLE_CLOUD_PROJECT),
      elasticMcpEndpoint: process.env.ELASTIC_MCP_ENDPOINT ? "configured" : "local-sample"
    }
  };
}
