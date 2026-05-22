# SentinelAgent Retail

SentinelAgent Retail is a functional agent demo for the Google Cloud Rapid Agent Hackathon. It targets the Elastic partner track and solves a brick-and-mortar retail operations problem: coordinating facility, queue, tenant, and safety signals during busy mall events.

The package runs locally without credentials, then can be deployed to Google Cloud with Vertex AI Gemini and an external Elastic MCP server.

## What It Does

- Uses a Gemini 3-compatible planner to produce multi-step operational actions.
- Exposes Elastic MCP-style tools for event search, ES|QL-like aggregation, and agent memory.
- Shows the plan, evidence, risk summary, and guardrails in a responsive operations dashboard.
- Includes sample retail telemetry for a World Cup watch-party surge and an HVAC energy-drift incident.
- Keeps paid dispatches and tenant penalties behind human approval guardrails.

## Hackathon Fit

- Challenge: Google Cloud Rapid Agent Hackathon
- Track: Elastic
- Required idea: functional agent powered by Gemini and Google Cloud Agent Builder that integrates a partner MCP server.
- This package: a Google Cloud-ready agent runtime with an Elastic MCP-compatible data layer and a local proof of behavior.

## Run Locally

```bash
npm test
npm start
```

Open `http://127.0.0.1:4173`.

The demo needs no API keys in local mode. It uses `data/retail_events.json` as the Elastic sample index.

## Optional Cloud Environment

Set these variables when deploying to Google Cloud or wiring real services:

```bash
GOOGLE_CLOUD_PROJECT=your-project-id
GOOGLE_CLOUD_LOCATION=us-central1
GEMINI_MODEL=gemini-3-pro
ELASTIC_MCP_ENDPOINT=https://your-elastic-mcp.example.com
PORT=8080
```

No credentials are included in this package. Use Google Cloud service account or workload identity configuration outside the repository.

## Project Structure

```text
public/                 Dashboard UI
src/                    Agent runtime and MCP tool layer
data/                   Local sample telemetry
tests/                  Node test coverage
docs/                   Architecture, Google Cloud, Elastic MCP, and demo notes
submission/             Devpost submission field draft
assets/                 Generated screenshots
```

## Devpost Assets

- Devpost field draft: `submission/devpost_submission.md`
- Demo script: `docs/DEMO_SCRIPT.md`
- Architecture: `docs/ARCHITECTURE.md` and `docs/architecture.svg`
- Google Cloud deployment plan: `docs/GOOGLE_CLOUD_AGENT_BUILDER.md`
- Elastic track notes: `docs/ELASTIC_MCP_TRACK.md`

## License

MIT. The public repository should keep `LICENSE` at the root so Devpost and GitHub can detect it.
