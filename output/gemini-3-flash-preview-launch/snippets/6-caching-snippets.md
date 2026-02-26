# Semantic Caching for Gemini 3 Flash — Code Snippets

## Overview
Reduce latency to milliseconds and slash API costs by enabling Portkey's Semantic Caching. Identical or similar prompts to Gemini 3 Flash Preview are returned instantly from the cache.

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

# Enable Semantic Caching for identical or similar requests
client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY")
).with_options(
    config={"cache": {"mode": "semantic"}}
)

# First request hits Google APIs. Second request is instantly cached.
response = client.chat.completions.create(
    model="gemini-3-flash-preview",
    messages=[{"role": "user", "content": "Summarize this 900-page PDF."}]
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

const client = new Portkey({ apiKey: process.env.PORTKEY_API_KEY });

const cachedClient = client.withOptions({
  config: { cache: { mode: "semantic" } }
});

const response = await cachedClient.chat.completions.create({
  model: "gemini-3-flash-preview",
  messages: [{ role: "user", content: "Summarize this 900-page PDF." }]
});
```

---

## cURL (REST API)

```bash
curl https://api.portkey.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "x-portkey-api-key: $PORTKEY_API_KEY" \
  -H "x-portkey-config: {\"cache\": {\"mode\": \"semantic\"}}" \
  -d '{
    "model": "gemini-3-flash-preview",
    "messages": [{"role": "user", "content": "Summarize this 900-page PDF."}]
  }'
```

---

## Notes
Semantic Caching is exceptionally powerful when combined with the massive 1M token context window of Gemini 3 Flash. You pay the token cost only once instead of every time the data is accessed.
