# Google Cloud Agent Builder Plan

This package is ready for a Google Cloud deployment path without committing credentials.

## Target Architecture

- Cloud Run hosts `server.js` and the dashboard.
- Vertex AI Gemini 3 performs the planning step.
- Google Cloud Agent Builder orchestrates the agent mission, tools, and grounding.
- Elastic MCP exposes search, ES|QL summaries, and agent memory tools.

## Runtime Environment

```bash
GOOGLE_CLOUD_PROJECT=your-project-id
GOOGLE_CLOUD_LOCATION=us-central1
GEMINI_MODEL=gemini-3-pro
ELASTIC_MCP_ENDPOINT=https://your-elastic-mcp.example.com
PORT=8080
```

## Cloud Run Build

```bash
gcloud run deploy sentinelagent-retail \
  --source . \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars GOOGLE_CLOUD_PROJECT=your-project-id,GOOGLE_CLOUD_LOCATION=us-central1,GEMINI_MODEL=gemini-3-pro,ELASTIC_MCP_ENDPOINT=https://your-elastic-mcp.example.com
```

## Agent Builder Tool Wiring

Create three callable tools that map to the same contract used locally:

- `elastic.search_events`
- `elastic.esql_summary`
- `elastic.write_agent_memory`

The planner prompt should ask Gemini to produce:

- priority,
- confidence,
- evidence-backed reasoning,
- owner-specific actions,
- due times,
- human-approval guardrails.

## Local Fallback

When Google Cloud variables are absent, `src/geminiPlanner.js` uses a deterministic planner so reviewers can run and test the project without credentials.
