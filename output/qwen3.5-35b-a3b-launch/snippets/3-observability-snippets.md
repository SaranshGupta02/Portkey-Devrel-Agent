# Observability & Cost Tracking — Code Snippets (Qwen3.5-35B-A3B)

## Overview
Tag every Qwen3.5-35B-A3B request with user, environment, and feature metadata. Track cost per user, latency by endpoint, and error rates — all visible in the Portkey dashboard in real time.

> **CRITICAL**: Snippets are ≤13 lines — optimized for dashboard rendering.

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
    Authorization=os.getenv("OPENROUTER_API_KEY"),
    metadata={
        "_user": "user_42",
        "environment": "production",
        "feature": "code-review"
    }
)
response = client.chat.completions.create(
    model="qwen/qwen3.5-35b-a3b",
    messages=[{"role": "user", "content": "Review my code"}]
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
  apiKey: process.env.PORTKEY_API_KEY,
  provider: "openrouter",
  Authorization: process.env.OPENROUTER_API_KEY,
  metadata: {
    _user: "user_42",
    environment: "production",
    feature: "code-review"
  }
});
const response = await client.chat.completions.create({
  model: "qwen/qwen3.5-35b-a3b",
  messages: [{ role: "user", content: "Review my code" }]
});
```

---

## cURL (REST API)

```bash
curl https://api.portkey.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "x-portkey-api-key: $PORTKEY_API_KEY" \
  -H "x-portkey-provider: openrouter" \
  -H "Authorization: Bearer $OPENROUTER_API_KEY" \
  -H 'x-portkey-metadata: {"_user":"user_42","environment":"production"}' \
  -d '{"model":"qwen/qwen3.5-35b-a3b","messages":[{"role":"user","content":"Hello!"}]}'
```

---

## Notes
- `_user` is a special key that enables per-user cost breakdown in the dashboard
- All metadata is filterable in [app.portkey.ai](https://app.portkey.ai) → Logs
- Combine with `metadata` + `trace_id` for distributed tracing across multi-agent pipelines
- Docs: [portkey.ai/docs/product/observability](https://portkey.ai/docs/product/observability)
