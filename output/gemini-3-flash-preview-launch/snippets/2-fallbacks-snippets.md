# Resilient Fallbacks for Gemini 3 Flash — Code Snippets

## Overview
Ensure 100% uptime by automatically falling back to another model (like Claude) if the primary Gemini 3 Flash Preview API experiences any downtime.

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

config = {
    "strategy": {"mode": "fallback"},
    "targets": [
        {"provider": "google", "override_params": {"model": "gemini-3-flash-preview"}},
        {"provider": "anthropic", "override_params": {"model": "claude-3-5-sonnet-20241022"}}
    ]
}

client = Portkey(api_key=os.getenv("PORTKEY_API_KEY")).with_options(config=config)

response = client.chat.completions.create(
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

const config = {
  strategy: { mode: "fallback" },
  targets: [
    { provider: "google", override_params: { model: "gemini-3-flash-preview" } },
    { provider: "anthropic", override_params: { model: "claude-3-5-sonnet-20241022" } }
  ]
};

const client = new Portkey({ apiKey: process.env.PORTKEY_API_KEY });
const fallbackClient = client.withOptions({ config });

const response = await fallbackClient.chat.completions.create({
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
  -H "x-portkey-config: {\"strategy\":{\"mode\":\"fallback\"},\"targets\":[{\"provider\":\"google\",\"override_params\":{\"model\":\"gemini-3-flash-preview\"}},{\"provider\":\"anthropic\",\"override_params\":{\"model\":\"claude-3-5-sonnet-20241022\"}}]}" \
  -d '{
    "messages": [{"role": "user", "content": "Analyze these files."}]
  }'
```

---

## Notes
Fallbacks guarantee reliability for agentic workflows using Gemini 3 Flash Preview. Portkey handles the complex logic of capturing the failure and re-routing the same context seamlessly.
