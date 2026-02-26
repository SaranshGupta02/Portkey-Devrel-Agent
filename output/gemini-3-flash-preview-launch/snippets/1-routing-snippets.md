# Fast Routing with Gemini 3 Flash — Code Snippets

## Overview
Easily route requests to Google's new Gemini 3 Flash Preview to take advantage of its 1M context window and 3x faster speeds—all using the standard Portkey AI Gateway interface.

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

client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY"),
    provider="google",
    Authorization=os.getenv("GOOGLE_API_KEY")
)

response = client.chat.completions.create(
    model="gemini-3-flash-preview",
    messages=[{"role": "user", "content": "Analyze these 100 code files."}]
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
  provider: "google",
  Authorization: process.env.GOOGLE_API_KEY
});

const response = await client.chat.completions.create({
  model: "gemini-3-flash-preview",
  messages: [{ role: "user", content: "Analyze these 100 code files." }]
});
console.log(response.choices[0].message.content);
```

---

## cURL (REST API)

```bash
curl https://api.portkey.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "x-portkey-api-key: $PORTKEY_API_KEY" \
  -H "x-portkey-provider: google" \
  -H "Authorization: Bearer $GOOGLE_API_KEY" \
  -d '{
    "model": "gemini-3-flash-preview",
    "messages": [{"role": "user", "content": "Analyze these 100 files."}]
  }'
```

---

## Notes
Gemini 3 Flash Preview is highly cost-effective ($0.50 per 1M tokens). By simply swapping the `provider` and `Authorization` variables, you can test it directly within your existing OpenAI-compatible apps using Portkey.
