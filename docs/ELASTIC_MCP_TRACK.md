# Elastic MCP Track

SentinelAgent Retail targets the Elastic partner track.

## Why Elastic

Retail operations data is fragmented across occupancy counters, POS systems, tenant messages, maintenance logs, and energy telemetry. Elastic is a strong context layer because an agent can retrieve, aggregate, and store operational memory from mixed structured and unstructured signals.

## MCP Tool Contract

The local package exposes three Elastic MCP-compatible tools:

```json
[
  {
    "name": "elastic.search_events",
    "description": "Search retail observability events by scenario, zone, source, severity, or free-text query."
  },
  {
    "name": "elastic.esql_summary",
    "description": "Aggregate events into ES|QL-like rollups for risk, wait time, energy, and staffing signals."
  },
  {
    "name": "elastic.write_agent_memory",
    "description": "Store the final agent decision as retrievable memory for future incidents."
  }
]
```

## Production Upgrade

Replace the local sample implementation with the official Elastic MCP server and map:

- retail event search to Elasticsearch hybrid search,
- signal aggregation to ES|QL,
- memory writes to an Elasticsearch index for agent decisions.

The UI and tests keep the same tool names, so the local proof can move to hosted Elastic with minimal integration work.
