# Guardrails — Code Snippets

## Overview
Secure your Kimi k2.5 model's output by natively enforcing output guardrails to prevent sensitive data leaks.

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
    "output_guardrails": [{
        "default.contains": {
            "operator": "none",
            "words": ["sensitive_data"]
        },
        "deny": True
    }]
}

client = client.with_options(config=config)
response = client.chat.completions.create(
    model="kimi-k2.5",
    messages=[{"role": "user", "content": "Analyze patient data."}]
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

let client = new Portkey({ apiKey: process.env.PORTKEY_API_KEY });

const config = {
  output_guardrails: [{
    "default.contains": { operator: "none", words: ["sensitive_data"] },
    deny: true
  }]
};

client = client.withOptions({ config });
const response = await client.chat.completions.create({
  model: "kimi-k2.5",
  messages: [{ role: "user", content: "Analyze patient data." }]
});
```

---

## cURL (REST API)

```bash
curl https://api.portkey.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "x-portkey-api-key: $PORTKEY_API_KEY" \
  -H "x-portkey-config: '{\"output_guardrails\":[{\"default.contains\":{\"operator\":\"none\",\"words\":[\"sensitive_data\"]},\"deny\":true}]}'" \
  -d '{
    "model": "kimi-k2.5",
    "messages": [{"role": "user", "content": "Analyze patient data."}]
  }'
```

---

## Notes
Add guardrails reliably centrally within Portkey so all model API calls, including self-directed inputs from Moonshot's agentic Kimi k2.5, are validated.
