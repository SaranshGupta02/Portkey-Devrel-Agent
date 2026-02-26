# Gateway Routing with Qwen3.5-Flash — Code Snippets

## Overview
Route requests to `qwen/qwen3.5-flash-02-23` through Portkey's AI Gateway for intelligent routing, observability, and reliability — with minimal code changes.

> **CRITICAL**: These snippets are optimized for the dashboard renderer (13-14 lines max).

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

# Route to Qwen3.5-Flash — 2 lines to get started
client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY"),
    provider="openrouter",
    Authorization=os.getenv("OPENROUTER_API_KEY")
)
response = client.chat.completions.create(
    model="qwen/qwen3.5-flash-02-23",
    messages=[{"role": "user", "content": "Hello!"}]
)
print(response.choices[0].message.content)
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
  apiKey: process.env.PORTKEY_API_KEY,
  provider: "openrouter",
  Authorization: process.env.OPENROUTER_API_KEY
});
const response = await client.chat.completions.create({
  model: "qwen/qwen3.5-flash-02-23",
  messages: [{ role: "user", content: "Hello!" }]
});
console.log(response.choices[0].message.content);
```

---

## cURL (REST API)

```bash
curl https://api.portkey.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "x-portkey-api-key: $PORTKEY_API_KEY" \
  -H "x-portkey-provider: openrouter" \
  -H "Authorization: Bearer $OPENROUTER_API_KEY" \
  -d '{
    "model": "qwen/qwen3.5-flash-02-23",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'
```

---

## Notes
- `provider: "openrouter"` — routes to OpenRouter which hosts Qwen3.5-Flash
- Model ID: `qwen/qwen3.5-flash-02-23` (OpenRouter format)
- Cost: $0.10/M input, $0.40/M output tokens
- Context: 1M tokens | Avg latency: ~0.59s
- All requests logged in Portkey dashboard at [app.portkey.ai](https://app.portkey.ai)
- Docs: [portkey.ai/docs](https://portkey.ai/docs/)
