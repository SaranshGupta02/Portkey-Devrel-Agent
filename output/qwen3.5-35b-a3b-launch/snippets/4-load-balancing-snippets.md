# Load Balancing — Code Snippets (Qwen3.5-35B-A3B)

## Overview
Distribute Qwen3.5-35B-A3B traffic across multiple targets using Portkey's weighted load balancing. Mix providers and API keys to eliminate rate limits and optimize cost/latency.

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

config = {
    "strategy": {"mode": "loadbalance"},
    "targets": [
        {"provider": "openrouter", "weight": 0.5,
         "override_params": {"model": "qwen/qwen3.5-35b-a3b"}},
        {"provider": "openai", "weight": 0.3,
         "override_params": {"model": "gpt-4o"}},
        {"provider": "anthropic", "weight": 0.2,
         "override_params": {"model": "claude-sonnet-4-20250514"}}
    ]
}
client = Portkey(api_key=os.getenv("PORTKEY_API_KEY"), config=config)
response = client.chat.completions.create(
    messages=[{"role": "user", "content": "Hello!"}]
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

const config = {
  strategy: { mode: "loadbalance" },
  targets: [
    { provider: "openrouter", weight: 0.5,
      override_params: { model: "qwen/qwen3.5-35b-a3b" } },
    { provider: "openai", weight: 0.3,
      override_params: { model: "gpt-4o" } },
    { provider: "anthropic", weight: 0.2,
      override_params: { model: "claude-sonnet-4-20250514" } }
  ]
};
const client = new Portkey({ apiKey: process.env.PORTKEY_API_KEY, config });
```

---

## cURL (REST API)

```bash
curl https://api.portkey.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "x-portkey-api-key: $PORTKEY_API_KEY" \
  -H "x-portkey-config: $PORTKEY_LB_CONFIG_ID" \
  -d '{"messages": [{"role": "user", "content": "Hello!"}]}'
```

---

## Notes
- `weight` values must sum to 1.0 across all targets
- Each target can have its own provider API key (`Authorization` header override)
- Load balancing also works across multiple keys of the same provider to overcome rate limits
- Docs: [portkey.ai/docs/product/ai-gateway/load-balancing](https://portkey.ai/docs/product/ai-gateway/load-balancing)
