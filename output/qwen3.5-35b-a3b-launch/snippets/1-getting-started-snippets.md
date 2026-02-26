# Getting Started with Qwen3.5-35B-A3B — Code Snippets

## Overview
Connect to Alibaba's Qwen3.5-35B-A3B (35B params, 3B active, 173 tok/s) via OpenRouter through the Portkey AI Gateway. Automatic observability, retries, and fallbacks included.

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
    Authorization=os.getenv("OPENROUTER_API_KEY")
)
response = client.chat.completions.create(
    model="qwen/qwen3.5-35b-a3b",
    messages=[{"role": "user", "content": "Explain MoE architecture briefly"}]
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
  model: "qwen/qwen3.5-35b-a3b",
  messages: [{ role: "user", content: "Explain MoE architecture briefly" }]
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
    "model": "qwen/qwen3.5-35b-a3b",
    "messages": [{"role": "user", "content": "Explain MoE architecture"}]
  }'
```

---

## Notes
- Provider slug for OpenRouter in Portkey: `"openrouter"`
- Model ID: `"qwen/qwen3.5-35b-a3b"` (exactly as listed on OpenRouter)
- All requests are logged in Portkey's observability dashboard automatically
- Docs: [portkey.ai/docs](https://portkey.ai/docs) | [app.portkey.ai](https://app.portkey.ai)
