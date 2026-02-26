# Gateway Fallbacks with Qwen3.5-Flash — Code Snippets

## Overview
Configure automatic fallbacks from `qwen/qwen3.5-flash-02-23` to backup providers using Portkey's AI Gateway — zero downtime even during provider outages.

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

config = {
    "strategy": {"mode": "fallback"},
    "targets": [
        {"provider": "openrouter",
         "override_params": {"model": "qwen/qwen3.5-flash-02-23"}},
        {"provider": "openai",
         "override_params": {"model": "gpt-4o-mini"}}
    ]
}
client = Portkey(api_key=os.getenv("PORTKEY_API_KEY")).with_options(config=config)
response = client.chat.completions.create(messages=[{"role": "user", "content": "Hello!"}])
# Qwen fails → auto-switches to GPT-4o-mini ✨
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
      override_params: { model: "qwen/qwen3.5-flash-02-23" } },
    { provider: "openai",
      override_params: { model: "gpt-4o-mini" } }
  ]
};
const client = new Portkey({ apiKey: process.env.PORTKEY_API_KEY }).withOptions({ config });
const response = await client.chat.completions.create({ messages: [{ role: "user", content: "Hello!" }] });
// Auto-failover: Qwen → GPT-4o-mini ✨
```

---

## cURL (REST API)

```bash
curl https://api.portkey.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "x-portkey-api-key: $PORTKEY_API_KEY" \
  -H "x-portkey-config: $(echo '{"strategy":{"mode":"fallback"},"targets":[{"provider":"openrouter","override_params":{"model":"qwen/qwen3.5-flash-02-23"}},{"provider":"openai","override_params":{"model":"gpt-4o-mini"}}]}' | base64)" \
  -d '{"messages": [{"role": "user", "content": "Hello!"}]}'
```

---

## Notes
- `strategy.mode: "fallback"` — Portkey tries targets in order, auto-failover on error
- Primary: `qwen/qwen3.5-flash-02-23` via OpenRouter ($0.10/M input tokens)
- Fallback: `gpt-4o-mini` via OpenAI (activated on 4xx/5xx errors or timeout)
- Every fallback event is logged in Portkey dashboard with full traces
- Add retries per target: `"retry": {"attempts": 3}`
- Docs: [portkey.ai/docs/product/ai-gateway/fallbacks](https://portkey.ai/docs/product/ai-gateway/fallbacks)
