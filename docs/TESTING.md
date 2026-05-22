# Testing

Run:

```bash
npm test
```

The tests cover:

- scenario loading,
- Elastic MCP event filtering,
- ES|QL-like summary calculations,
- agent plan generation,
- scenario-specific action changes.

Manual browser QA:

```bash
npm start
```

Then verify:

- `http://127.0.0.1:4173/api/scenarios`
- `http://127.0.0.1:4173/api/run-agent?scenario=mall_surge`
- desktop, tablet, and mobile dashboard rendering
- keyboard focus on mission buttons and Run agent
