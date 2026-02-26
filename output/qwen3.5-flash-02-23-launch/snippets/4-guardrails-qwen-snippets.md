# Guardrails with Qwen3.5-Flash + Portkey — Code Snippets

## Overview
Protect your Qwen3.5-Flash application with Portkey's AI Gateway guardrails — block PII leaks, prompt injection, and harmful content before they reach users.

> **CRITICAL**: Snippets are optimized for dashboard renderer (13-14 lines max).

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
        "default.pii": {"operator": "none"},
        "deny": True   # Block response if PII detected
    }],
    "input_guardrails": [{
        "default.prompt_injection_detection": {},
        "deny": True   # Block prompt injection attempts
    }]
}
client = Portkey(api_key=os.getenv("PORTKEY_API_KEY")).with_options(config=config)
response = client.chat.completions.create(
    model="qwen/qwen3.5-flash-02-23",
    messages=[{"role": "user", "content": "Hello!"}]
)
# PII-safe, injection-protected outputs ✨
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
  output_guardrails: [{ "default.pii": { operator: "none" }, deny: true }],
  input_guardrails: [{ "default.prompt_injection_detection": {}, deny: true }]
};
const client = new Portkey({ apiKey: process.env.PORTKEY_API_KEY }).withOptions({ config });
const response = await client.chat.completions.create({
  model: "qwen/qwen3.5-flash-02-23",
  messages: [{ role: "user", content: "Hello!" }]
});
// Guardrails enforced at gateway level ✨
```

---

## cURL (REST API)

```bash
curl https://api.portkey.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "x-portkey-api-key: $PORTKEY_API_KEY" \
  -H "x-portkey-provider: openrouter" \
  -H "Authorization: Bearer $OPENROUTER_API_KEY" \
  -H "x-portkey-config: SAVED_CONFIG_ID" \
  -d '{"model": "qwen/qwen3.5-flash-02-23", "messages": [{"role":"user","content":"Hello!"}]}'
```

---

## Notes
- `deny: true` → blocks the entire request if guardrail triggers
- `deny: false` → allows response but flags it in observability dashboard
- Integrated with **Javelin AI Security** for enterprise Trust & Safety
- Protects: PII, harmful content, prompt injection, toxic language, PHI
- Docs: [portkey.ai/docs/product/guardrails](https://portkey.ai/docs/product/guardrails)
