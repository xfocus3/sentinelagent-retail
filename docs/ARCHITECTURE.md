# Architecture

SentinelAgent Retail is structured as a deployable agent runtime plus a dashboard.

## Flow

1. A user chooses a retail operations mission.
2. The agent asks the Elastic MCP layer for relevant events and an ES|QL-like summary.
3. The Gemini-compatible planner turns the evidence into a prioritized action plan.
4. The agent writes a decision summary back to memory through the Elastic MCP layer.
5. The dashboard shows the plan, evidence, signal mix, guardrails, and memory key.

## Components

- `server.js`: local HTTP server and JSON API.
- `src/agent.js`: orchestrates tool calls, planning, and memory.
- `src/elasticMcp.js`: local MCP-compatible Elastic tools.
- `src/geminiPlanner.js`: deterministic local planner with Vertex AI-ready configuration points.
- `public/`: responsive dashboard.
- `data/`: local sample retail telemetry.

## Production Path

The local MCP implementation is intentionally small. In production, set `ELASTIC_MCP_ENDPOINT` and route tool calls to the official Elastic MCP server. Set `GOOGLE_CLOUD_PROJECT` and `GOOGLE_CLOUD_LOCATION` to run the planning step through Vertex AI Gemini from a Cloud Run or Agent Builder-backed deployment.

## Safety

The agent can recommend work, communicate status, and write decision memory. It does not automatically spend money, penalize tenants, or dispatch paid contractors without human approval.
