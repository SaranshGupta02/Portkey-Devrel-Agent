# Observability — Code Snippets

## Overview
Gain complete visibility into Kimi k2.5's performance and agentic loops. View deeply nested traces, latency, and tokens directly in Portkey.

> **CRITICAL**: The snippets below must be EXTREMELY short (13-14 lines maximum). If longer, they will physically overflow the dashboard renderer. Cut all non-essential boilerplate. Focus purely on the advertised feature.

---

## Python

### Installation
```bash
pip install portkey-ai
```

### Code
```python
import os
from portkey_ai import Portkey

# Attach trace ID to group multiple agent loops together
client = Portkey(api_key=os.getenv("PORTKEY_API_KEY")).with_options(
    trace_id="kimi-agent-trace-1234"
)

response = client.chat.completions.create(
    model="kimi-k2.5",
    messages=[{"role": "user", "content": "Explain agentic reasoning."}]
)
print("Request visible in Portkey Logs.")
```

---

## JavaScript / TypeScript

### Installation
```bash
npm install portkey-ai
```

### Code
```javascript
import Portkey from "portkey-ai";

let client = new Portkey({ apiKey: process.env.PORTKEY_API_KEY });

client = client.withOptions({
  traceId: "kimi-agent-trace-1234"
});

const response = await client.chat.completions.create({
  model: "kimi-k2.5",
  messages: [{ role: "user", content: "Explain agentic reasoning." }]
});
```

---

## cURL (REST API)

```bash
curl https://api.portkey.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "x-portkey-api-key: $PORTKEY_API_KEY" \
  -H "x-portkey-trace-id: kimi-agent-trace-1234" \
  -d '{
    "model": "kimi-k2.5",
    "messages": [{"role": "user", "content": "Explain agentic reasoning."}]
  }'
```

---

## Notes
Using Trace IDs allows you to group complex chains of agentic calls into a single, cohesive log view.
