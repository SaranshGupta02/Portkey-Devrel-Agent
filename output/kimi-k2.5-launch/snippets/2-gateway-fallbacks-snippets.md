# Fallbacks — Code Snippets

## Overview
Ensure 99.9% uptime for the Kimi k2.5 agentic model by automatically falling back to Anthropic or OpenAI if Moonshot API drops.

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

client = Portkey(api_key=os.getenv("PORTKEY_API_KEY"))

config = {
    "strategy": {"mode": "fallback"},
    "targets": [
        {"provider": "moonshot", "override_params": {"model": "kimi-k2.5"}},
        {"provider": "anthropic", "override_params": {"model": "claude-3-5-sonnet-20241022"}}
    ]
}

client = client.with_options(config=config)
response = client.chat.completions.create(
    messages=[{"role": "user", "content": "Ensure 99.9% uptime."}]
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

let client = new Portkey({ apiKey: process.env.PORTKEY_API_KEY });

const config = {
  strategy: { mode: "fallback" },
  targets: [
    { provider: "moonshot", override_params: { model: "kimi-k2.5" } },
    { provider: "anthropic", override_params: { model: "claude-3-5-sonnet-20241022" } }
  ]
};

client = client.withOptions({ config });
const response = await client.chat.completions.create({
  messages: [{ role: "user", content: "Ensure 99.9% uptime." }]
});
console.log(response.choices[0].message.content);
```

---

## cURL (REST API)

```bash
curl https://api.portkey.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "x-portkey-api-key: $PORTKEY_API_KEY" \
  -H "x-portkey-config: '{\"strategy\":{\"mode\":\"fallback\"},\"targets\":[{\"provider\":\"moonshot\",\"override_params\":{\"model\":\"kimi-k2.5\"}},{\"provider\":\"anthropic\",\"override_params\":{\"model\":\"claude-3-5-sonnet-20241022\"}}]}'" \
  -d '{
    "messages": [{"role": "user", "content": "Ensure 99.9% uptime."}]
  }'
```

---

## Notes
Routing to different providers via Portkey fallbacks means you do not have to write separate SDK logic to handle timeouts or rate limits for Kimi k2.5.
