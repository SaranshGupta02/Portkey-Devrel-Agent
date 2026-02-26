# Fallbacks with Qwen3.5-35B-A3B — Code Snippets

## Overview
Configure automatic fallbacks: Qwen3.5-35B-A3B (primary via OpenRouter) → GPT-4o (backup). If the primary fails, Portkey silently switches — zero downtime, zero code changes.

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
    "strategy": {"mode": "fallback"},
    "targets": [
        {"provider": "openrouter",
         "override_params": {"model": "qwen/qwen3.5-35b-a3b"}},
        {"provider": "openai",
         "override_params": {"model": "gpt-4o"}}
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
  strategy: { mode: "fallback" },
  targets: [
    { provider: "openrouter",
      override_params: { model: "qwen/qwen3.5-35b-a3b" } },
    { provider: "openai",
      override_params: { model: "gpt-4o" } }
  ]
};
const client = new Portkey({ apiKey: process.env.PORTKEY_API_KEY, config });
const response = await client.chat.completions.create({
  messages: [{ role: "user", content: "Hello!" }]
});
```

---

## cURL (REST API)

```bash
curl https://api.portkey.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "x-portkey-api-key: $PORTKEY_API_KEY" \
  -H "x-portkey-config: $PORTKEY_FALLBACK_CONFIG_ID" \
  -d '{"messages": [{"role": "user", "content": "Hello!"}]}'
```

---

## Notes
- Create the fallback config in [Portkey Config Studio](https://app.portkey.ai) and reference by ID for cURL
- Portkey retries the primary 3x before triggering the fallback
- Full fallback docs: [portkey.ai/docs/product/ai-gateway/fallbacks](https://portkey.ai/docs/product/ai-gateway/fallbacks)
