# Gemini 3.1 Pro Agentic Capabilities — Code Snippets

## Overview
Gemini 3.1 Pro features an massive 1M token context window and excels at agentic tasks. Access it easily via Portkey's Gateway.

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

# Gemini 3.1 Pro Agentic task execution
response = client.chat.completions.create(
    model="gemini-3.1-pro",
    messages=[{"role": "user", "content": "Analyze codebase."}]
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

// Gemini 3.1 Pro Agentic task execution
const response = await client.chat.completions.create({
  model: "gemini-3.1-pro",
  messages: [{ role: "user", content: "Analyze codebase." }]
});
console.log(response.choices[0].message.content);
```

---

## cURL (REST API)

```bash
curl https://api.portkey.ai/v1/chat/completions \
  -H "x-portkey-api-key: $PORTKEY_API_KEY" \
  -H "x-portkey-provider: google" \
  -H "Authorization: Bearer $GOOGLE_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemini-3.1-pro",
    "messages": [{"role": "user", "content": "Analyze codebase."}]
  }'
```

---

## Notes
Configure Portkey API and Google API keys in your environment variables. The Gateway seamlessly translates your queries to the Gemini 3.1 Pro model.
