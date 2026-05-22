# Devpost Submission Draft

## Project Title

SentinelAgent Retail

## Tagline

A Gemini-powered retail operations agent that uses Elastic MCP tools to turn live mall signals into evidence-backed action plans.

## Track

Elastic

## Inspiration

Brick-and-mortar retail teams often respond to busy events with fragmented context: occupancy counters in one place, tenant requests in another, facility alerts somewhere else, and no shared decision memory. SentinelAgent Retail gives those teams an agent that can retrieve the right signals, reason over them, assign work, and keep humans in control.

## What It Does

SentinelAgent Retail runs two missions:

- World Cup Watch Party Surge: crowd, queue, tenant, and escalator events are turned into a critical operations plan.
- Energy Drift and Comfort Complaints: HVAC, energy, and tenant complaint signals become a facilities plan.

The agent retrieves evidence through Elastic MCP-style tools, creates a Gemini-compatible multi-step plan, writes a decision record to memory, and shows the result in a responsive dashboard.

## How We Built It

- Node.js local runtime and static dashboard.
- Gemini 3-compatible planner with Vertex AI environment hooks.
- Elastic MCP-compatible tool layer with event search, ES|QL-like aggregation, and memory write tools.
- Google Cloud deployment plan for Cloud Run, Vertex AI Gemini 3, and Agent Builder orchestration.

## Google Cloud Use

The local demo runs without credentials for judging. In deployment, Cloud Run hosts the app, Vertex AI Gemini 3 powers planning, and Google Cloud Agent Builder orchestrates the mission and Elastic MCP tools.

## Elastic Use

The project targets the Elastic track. The local `src/elasticMcp.js` module implements the same tool names and response shapes expected from an Elastic MCP server:

- `elastic.search_events`
- `elastic.esql_summary`
- `elastic.write_agent_memory`

## Challenges

The main design challenge was keeping the agent useful without letting it over-automate risky work. The solution is to let the agent recommend dispatches and communications while requiring human approval for paid contractor dispatch, tenant penalties, or safety-sensitive decisions.

## Accomplishments

- Built a functional agent loop with evidence retrieval, planning, actions, and memory.
- Created a dashboard that works on desktop, tablet, and mobile.
- Added deterministic tests so judges can verify behavior without cloud credentials.
- Prepared a Google Cloud and Elastic production path without shipping secrets.

## What Is Next

- Connect to an official Elastic MCP server and live Elasticsearch indexes.
- Route planning through Vertex AI Gemini 3 in Cloud Run.
- Add Agent Builder deployment screenshots and a hosted demo URL.
- Record the final 3-minute demo video.

## URLs To Fill Before Final Submission

- Hosted project URL: `TODO`
- Public repository URL: `TODO`
- Demo video URL: `TODO`
