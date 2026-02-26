# Codex 5.3 Agentic Capabilities — Code Snippets

## Overview
Codex 5.3 is optimized for advanced agentic coding tasks. Access the latest model efficiently through Portkey's unified Gateway.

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
    provider="openai",
    Authorization=os.getenv("OPENAI_API_KEY")
)

# Codex 5.3 Agentic code generation
response = client.chat.completions.create(
    model="codex-5.3",
    messages=[{"role": "user", "content": "Refactor authentication module."}]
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
  provider: "openai",
  Authorization: process.env.OPENAI_API_KEY
});

// Codex 5.3 Agentic code generation
const response = await client.chat.completions.create({
  model: "codex-5.3",
  messages: [{ role: "user", content: "Refactor authentication module." }]
});
console.log(response.choices[0].message.content);
```

---

## cURL (REST API)

```bash
curl https://api.portkey.ai/v1/chat/completions \
  -H "x-portkey-api-key: $PORTKEY_API_KEY" \
  -H "x-portkey-provider: openai" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "codex-5.3",
    "messages": [{"role": "user", "content": "Refactor authentication module."}]
  }'
```

---

## Notes
Set your `PORTKEY_API_KEY` and `OPENAI_API_KEY` to seamlessly route coding queries to Codex 5.3.
