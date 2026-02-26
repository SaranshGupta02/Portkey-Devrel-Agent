# Observability & Metadata Logging with Qwen3.5-Flash — Code Snippets

## Overview
Tag every Qwen3.5-Flash request with custom metadata to enable per-user, per-feature cost tracking and full trace observability in Portkey's dashboard.

> **CRITICAL**: Snippets are optimized for dashboard renderer (13-14 lines max).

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

client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY"),
    provider="openrouter",
    Authorization=os.getenv("OPENROUTER_API_KEY")
).with_options(metadata={
    "_user": "user_123",        # Per-user cost attribution
    "feature": "customer_chat", # Per-feature spend tracking
    "environment": "production" # Prod vs staging split
})
response = client.chat.completions.create(
    model="qwen/qwen3.5-flash-02-23",
    messages=[{"role": "user", "content": "Hello!"}]
)
# Full trace logged in Portkey dashboard ✨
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
}).withOptions({ metadata: {
  _user: "user_123",
  feature: "customer_chat",
  environment: "production"
}});
const response = await client.chat.completions.create({
  model: "qwen/qwen3.5-flash-02-23",
  messages: [{ role: "user", content: "Hello!" }]
});
// Logs + traces available at app.portkey.ai ✨
```

---

## cURL (REST API)

```bash
curl https://api.portkey.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "x-portkey-api-key: $PORTKEY_API_KEY" \
  -H "x-portkey-provider: openrouter" \
  -H "Authorization: Bearer $OPENROUTER_API_KEY" \
  -H "x-portkey-metadata: {\"_user\":\"user_123\",\"feature\":\"chat\",\"environment\":\"production\"}" \
  -d '{"model": "qwen/qwen3.5-flash-02-23", "messages": [{"role": "user", "content": "Hello!"}]}'
```

---

## Notes
- `_user` is a special Portkey field — enables per-user cost dashboards
- All metadata is filterable in Portkey Logs at [app.portkey.ai](https://app.portkey.ai)
- Track: token usage, latency, model, provider, cost — per any metadata dimension
- 2025 Gartner® Cool Vendor™ in LLM Observability
- Docs: [portkey.ai/docs/product/observability](https://portkey.ai/docs/product/observability)
