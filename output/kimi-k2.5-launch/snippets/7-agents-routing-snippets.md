# Agents — Code Snippets

## Overview
Drop Portkey into any major agent framework (Autogen, CrewAI, LlamaIndex, LangChain) that supports the OpenAI SDK to use Kimi k2.5's native agentic capabilities safely.

> **CRITICAL**: The snippets below must be EXTREMELY short (13-14 lines maximum). If longer, they will physically overflow the dashboard renderer. Cut all non-essential boilerplate. Focus purely on the advertised feature.

---

## Python

### Installation
```bash
pip install openai
```

### Code
```python
import os
from openai import OpenAI

# Use Portkey with the native OpenAI SDK in CrewAI or Autogen
client = OpenAI(
    api_key="dummy",
    base_url="https://api.portkey.ai/v1",
    default_headers={
        "x-portkey-api-key": os.getenv("PORTKEY_API_KEY"),
        "x-portkey-provider": "moonshot"
    }
)

response = client.chat.completions.create(
    model="kimi-k2.5",
    messages=[{"role": "user", "content": "Start agentic loop."}]
)
```

---

## JavaScript / TypeScript

### Installation
```bash
npm install openai
```

### Code
```javascript
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: "dummy",
  baseURL: "https://api.portkey.ai/v1",
  defaultHeaders: {
    "x-portkey-api-key": process.env.PORTKEY_API_KEY,
    "x-portkey-provider": "moonshot"
  }
});

const response = await client.chat.completions.create({
  model: "kimi-k2.5",
  messages: [{ role: "user", content: "Start agentic loop." }]
});
```

---

## cURL (REST API)

```bash
curl https://api.portkey.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer dummy" \
  -H "x-portkey-api-key: $PORTKEY_API_KEY" \
  -H "x-portkey-provider: moonshot" \
  -d '{
    "model": "kimi-k2.5",
    "messages": [{"role": "user", "content": "Start agentic loop."}]
  }'
```

---

## Notes
Because Portkey acts as a transparent proxy fully compatible with the OpenAI API format, it seamlessly integrates Moonshot's Kimi k2.5 into existing agent workflows.
