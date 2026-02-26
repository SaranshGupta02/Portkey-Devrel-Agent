# Claude Sonnet 4.6 Cost Tracking — Code Snippets

## Overview
These snippets demonstrate how to use Portkey's metadata tracking to monitor and attribute the extreme costs associated with Claude Sonnet 4.6's massive 1 Million token context window.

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

# Initialize Portkey client
client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY"),
    provider="anthropic",
    Authorization=os.getenv("ANTHROPIC_API_KEY")
)

# Tag the massive 1M context request with metadata to track costs
client = client.with_options(
    metadata={
        "_user": "enterprise_user_88",
        "session_id": "codebase_refactor_session",
        "environment": "production",
        "feature": "1m-context-rag"
    }
)

# Make the request with massive context
response = client.chat.completions.create(
    model="claude-3-5-sonnet-20260217",
    messages=[
        {"role": "system", "content": "You are a code reviewer."},
        {"role": "user", "content": "Here is the entire 800k token repository. Find semantic bugs."}
    ]
)

print(f"Cost tracked for user 'enterprise_user_88'!")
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

// Initialize Portkey client
const client = new Portkey({
  apiKey: process.env.PORTKEY_API_KEY,
  provider: "anthropic",
  Authorization: process.env.ANTHROPIC_API_KEY
});

// Tag the massive 1M context request with metadata
const configuredClient = client.withOptions({
  metadata: {
    _user: "enterprise_user_88",
    session_id: "codebase_refactor_session",
    environment: "production",
    feature: "1m-context-rag"
  }
});

// Make the request inside the app
const response = await configuredClient.chat.completions.create({
  model: "claude-3-5-sonnet-20260217",
  messages: [
    { role: "system", content: "You are a code reviewer." },
    { role: "user", content: "Here is the entire 800k token repository. Find semantic bugs." }
  ]
});

console.log("Cost tracked on Portkey Dashboard!");
```

---

## cURL (REST API)

```bash
curl https://api.portkey.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "x-portkey-api-key: $PORTKEY_API_KEY" \
  -H "x-portkey-provider: anthropic" \
  -H "Authorization: Bearer $ANTHROPIC_API_KEY" \
  -H 'x-portkey-metadata: {"_user":"enterprise_user_88","environment":"production","feature":"1m-context-rag"}' \
  -d '{
    "model": "claude-3-5-sonnet-20260217",
    "messages": [
      {"role": "system", "content": "You are a code reviewer."},
      {"role": "user", "content": "Here is the entire 800k token repository. Find semantic bugs."}
    ]
  }'
```

---

## Notes
Because Sonnet 4.6 charges long-context pricing ($6 input / $22.50 output) on prompts traversing beyond 200,000 tokens, Portkey native cost tracking prevents sudden bill shock without any complex infrastructure setup.
