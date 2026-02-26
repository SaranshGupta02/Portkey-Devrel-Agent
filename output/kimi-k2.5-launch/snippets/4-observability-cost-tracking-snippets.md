# Cost Tracking — Code Snippets

## Overview
Tag 256k context requests with custom team and project metadata to monitor exact cost breakdowns on the Portkey dashboard and keep track of agentic expenses.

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

# Tag request with metadata for cost tracking
client = Portkey(api_key=os.getenv("PORTKEY_API_KEY")).with_options(
    metadata={
        "_user": "data_analysis_team",
        "environment": "production",
        "model_version": "kimi-k2.5"
    }
)

response = client.chat.completions.create(
    model="kimi-k2.5",
    messages=[{"role": "user", "content": "Process 256k tokens."}]
)
print("Request logged for tracking.")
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

client = client.withOptions({
  metadata: {
    _user: "data_analysis_team",
    environment: "production",
    model_version: "kimi-k2.5"
  }
});

const response = await client.chat.completions.create({
  model: "kimi-k2.5",
  messages: [{ role: "user", content: "Process 256k tokens." }]
});
```

---

## cURL (REST API)

```bash
curl https://api.portkey.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "x-portkey-api-key: $PORTKEY_API_KEY" \
  -H "x-portkey-metadata: '{\"_user\":\"data_analysis_team\",\"environment\":\"production\"}'" \
  -d '{
    "model": "kimi-k2.5",
    "messages": [{"role": "user", "content": "Process 256k tokens."}]
  }'
```

---

## Notes
Track and split your cost data per end user or team accurately.
