# Gateway Routing — Code Snippets

## Overview
Route your Agentic requests seamlessly to the new Kimi k2.5 model (256k context) via Portkey's unified AI Gateway with just a 2-line change.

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

# Initialize Portkey client for Moonshot
client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY"),
    provider="moonshot",
    Authorization=os.getenv("MOONSHOT_API_KEY")
)

response = client.chat.completions.create(
    model="kimi-k2.5",
    messages=[{"role": "user", "content": "Analyze data."}]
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
  provider: "moonshot",
  Authorization: process.env.MOONSHOT_API_KEY
});

const response = await client.chat.completions.create({
  model: "kimi-k2.5",
  messages: [{ role: "user", content: "Analyze data." }]
});
console.log(response.choices[0].message.content);
```

---

## cURL (REST API)

```bash
curl https://api.portkey.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "x-portkey-api-key: $PORTKEY_API_KEY" \
  -H "x-portkey-provider: moonshot" \
  -H "Authorization: Bearer $MOONSHOT_API_KEY" \
  -d '{
    "model": "kimi-k2.5",
    "messages": [{"role": "user", "content": "Analyze data."}]
  }'
```

---

## Notes
Kimi k2.5 supports up to 256k tokens. Ensure your prompt payloads stay within Moonshot's limits. View metrics in the Portkey dashboard.
