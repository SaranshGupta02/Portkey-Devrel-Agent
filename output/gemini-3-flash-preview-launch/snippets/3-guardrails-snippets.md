# Secure Guardrails for Gemini 3 Flash — Code Snippets

## Overview
Protect your powerful agentic workflows by ensuring sensitive data (PII) is never leaked by or to Gemini 3 Flash Preview. Portkey intercepts and denies or redacts sensitive data automatically.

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
    "output_guardrails": [{
        "default.pii": {
            "operator": "none",
            "entities": ["CREDIT_CARD", "SSN"]
        },
        "deny": True
    }]
}

client = Portkey(api_key=os.getenv("PORTKEY_API_KEY")).with_options(config=config)

response = client.chat.completions.create(
    model="gemini-3-flash-preview",
    messages=[{"role": "user", "content": "Extract customer data."}]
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

const config = {
  output_guardrails: [{
    "default.pii": { operator: "none", entities: ["CREDIT_CARD", "SSN"] },
    deny: true
  }]
};

const client = new Portkey({ apiKey: process.env.PORTKEY_API_KEY });
const secureClient = client.withOptions({ config });

const response = await secureClient.chat.completions.create({
  model: "gemini-3-flash-preview",
  messages: [{ role: "user", content: "Extract customer data." }]
});
```

---

## cURL (REST API)

```bash
curl https://api.portkey.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "x-portkey-api-key: $PORTKEY_API_KEY" \
  -H "x-portkey-config: {\"output_guardrails\":[{\"default.pii\":{\"operator\":\"none\",\"entities\":[\"CREDIT_CARD\",\"SSN\"]},\"deny\":true}]}" \
  -d '{
    "model": "gemini-3-flash-preview",
    "messages": [{"role": "user", "content": "Extract customer data."}]
  }'
```

---

## Notes
By enforcing `deny: true` on PII entities, Portkey will actively block the prompt from proceeding if the specified data is detected, securing your users and maintaining enterprise compliance simultaneously.
