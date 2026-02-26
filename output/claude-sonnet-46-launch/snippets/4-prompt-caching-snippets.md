# Claude Sonnet 4.6 Prompt Caching — Code Snippets

## Overview
These snippets demonstrate how to use Portkey's gateway to seamlessly transport and monitor Anthropic's Prompt Caching metrics when running heavy iterative tasks like Sonnet 4.6's Computer Use.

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

huge_system_prompt = "You are a desktop assistant. " * 5000 # Simulated heavy prompt

# Pass the request through Portkey, tagging it for the dashboard
response = client.chat.completions.create(
    model="claude-3-5-sonnet-20260217",
    messages=[
        {
            "role": "system", 
            "content": huge_system_prompt
        },
        {
            "role": "user", 
            "content": "Take a screenshot and execute the next mouse click."
        }
    ],
    metadata={"workflow": "computer-use-agent"}
)

# Portkey automatically tracks the cached token savings in the background!
print("Tokens used:", response.usage.total_tokens)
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

const hugeSystemPrompt = "You are a desktop assistant. ".repeat(5000);

const response = await client.chat.completions.create({
  model: "claude-3-5-sonnet-20260217",
  messages: [
    { role: "system", content: hugeSystemPrompt },
    { role: "user", content: "Take a screenshot and execute the next mouse click." }
  ],
  metadata: { workflow: "computer-use-agent" }
});

console.log("Tokens used:", response.usage.total_tokens);
```

---

## cURL (REST API)

```bash
curl https://api.portkey.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "x-portkey-api-key: $PORTKEY_API_KEY" \
  -H "x-portkey-provider: anthropic" \
  -H "Authorization: Bearer $ANTHROPIC_API_KEY" \
  -H 'x-portkey-metadata: {"workflow":"computer-use-agent"}' \
  -d '{
    "model": "claude-3-5-sonnet-20260217",
    "messages": [
      {"role": "system", "content": "You are a desktop assistant... (massive block)"},
      {"role": "user", "content": "Take a screenshot and execute the next mouse click."}
    ]
  }'
```

---

## Notes
Because Sonnet 4.6's Computer Use generates enormous, recursive payloads (passing desktop screenshots back and forth), Prompt Caching is essential. Portkey transparently handles the Anthropic caching headers and visualizes your latency optimizations on the dashboard.
