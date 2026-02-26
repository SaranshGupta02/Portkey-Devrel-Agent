# Tracing Gemini 3 Flash — Code Snippets

## Overview
Monitor the speed (218 tokens/sec) and latency of your massive 1M token Gemini 3 Flash requests in real time using Portkey's built-in observability dashboard.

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

# All requests are automatically traced and logged
client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY"),
    trace_id="gemini-eval-run-123"
)

response = client.chat.completions.create(
    model="gemini-3-flash-preview",
    messages=[{"role": "user", "content": "Explain quantum computing."}]
)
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

const client = new Portkey({
  apiKey: process.env.PORTKEY_API_KEY
});

// Pass custom trace ID for the observability dashboard
const response = await client.chat.completions.create(
  {
    model: "gemini-3-flash-preview",
    messages: [{ role: "user", content: "Explain quantum computing." }]
  },
  { traceId: "gemini-eval-run-123" }
);
```

---

## cURL (REST API)

```bash
curl https://api.portkey.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "x-portkey-api-key: $PORTKEY_API_KEY" \
  -H "x-portkey-trace-id: gemini-eval-run-123" \
  -d '{
    "model": "gemini-3-flash-preview",
    "messages": [{"role": "user", "content": "Explain quantum computing."}]
  }'
```

---

## Notes
By adding `trace_id` to your request, Portkey groups your calls together in the dashboard. This allows you to inspect payload sizes, latency, cost, and raw text logs—critical for debugging long configurations and agentic chains.
