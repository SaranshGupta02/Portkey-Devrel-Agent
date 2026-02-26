# Caching — Code Snippets

## Overview
Save costs and reduce latency for repetitive Kimi k2.5 requests (like system agent loops) by using Portkey's built-in semantic caching.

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

# Enable caching to save costs and reduce latency
client = Portkey(api_key=os.getenv("PORTKEY_API_KEY")).with_options(
    config={"cache": {"mode": "semantic"}}
)

response = client.chat.completions.create(
    model="kimi-k2.5",
    messages=[{"role": "user", "content": "What is the capital of France?"}]
)
print("Response served optimally.")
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
  config: { cache: { mode: "semantic" } }
});

const response = await client.chat.completions.create({
  model: "kimi-k2.5",
  messages: [{ role: "user", content: "What is the capital of France?" }]
});
```

---

## cURL (REST API)

```bash
curl https://api.portkey.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "x-portkey-api-key: $PORTKEY_API_KEY" \
  -H "x-portkey-config: '{\"cache\":{\"mode\":\"semantic\"}}'" \
  -d '{
    "model": "kimi-k2.5",
    "messages": [{"role": "user", "content": "What is the capital of France?"}]
  }'
```

---

## Notes
Semantic cache ensures that even if a prompt is slightly rephrased, Portkey can return a cached response without calling the model.
