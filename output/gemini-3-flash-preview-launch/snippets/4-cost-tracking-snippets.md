# Cost Tracking for Gemini 3 Flash — Code Snippets

## Overview
Gemini 3 Flash Preview is highly cost-effective ($0.50 / 1M input tokens). Use Portkey's metadata tracking to monitor exact spend per-user, workspace, or environment instantly on your dashboard.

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

# Add cost tracking metadata to every request
client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY")
).with_options(
    metadata={"_user": "user_456", "environment": "production"}
)

response = client.chat.completions.create(
    model="gemini-3-flash-preview",
    messages=[{"role": "user", "content": "Analyze report."}]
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

const client = new Portkey({ apiKey: process.env.PORTKEY_API_KEY });

const trackingClient = client.withOptions({
  metadata: { _user: "user_456", environment: "production" }
});

const response = await trackingClient.chat.completions.create({
  model: "gemini-3-flash-preview",
  messages: [{ role: "user", content: "Analyze report." }]
});
```

---

## cURL (REST API)

```bash
curl https://api.portkey.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "x-portkey-api-key: $PORTKEY_API_KEY" \
  -H "x-portkey-metadata: {\"_user\": \"user_456\", \"environment\": \"production\"}" \
  -d '{
    "model": "gemini-3-flash-preview",
    "messages": [{"role": "user", "content": "Analyze report."}]
  }'
```

---

## Notes
Appending metadata like `_user` or `workspace_id` automatically aggregates metrics on the Portkey dashboard. This allows you to track unit economics across millions of requests instantly.
