# Claude Sonnet 4.6 Fallbacks — Code Snippets

## Overview
These snippets demonstrate how to use Portkey to automatically fallback from Claude Sonnet 4.6 to an OpenAI model in case of rate limits or provider downtime, ensuring 100% reliability for agentic workflows.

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
)

# Define a fallback strategy: Sonnet 4.6 first, then GPT-4o
config = {
    "strategy": {"mode": "fallback"},
    "targets": [
        {
            "provider": "anthropic", 
            "api_key": os.getenv("ANTHROPIC_API_KEY"),
            "override_params": {"model": "claude-3-5-sonnet-20260217"}
        },
        {
            "provider": "openai", 
            "api_key": os.getenv("OPENAI_API_KEY"),
            "override_params": {"model": "gpt-4o"}
        }
    ]
}

# Attach config and make request
client = client.with_options(config=config)
response = client.chat.completions.create(
    messages=[
        {"role": "system", "content": "You are an agentic coder."},
        {"role": "user", "content": "Write a python script."}
    ]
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

// Initialize Portkey client
const client = new Portkey({
  apiKey: process.env.PORTKEY_API_KEY,
});

const config = {
  strategy: { mode: "fallback" },
  targets: [
    {
      provider: "anthropic",
      api_key: process.env.ANTHROPIC_API_KEY,
      override_params: { model: "claude-3-5-sonnet-20260217" }
    },
    {
      provider: "openai",
      api_key: process.env.OPENAI_API_KEY,
      override_params: { model: "gpt-4o" }
    }
  ]
};

// Attach config and make request
const configuredClient = client.withOptions({ config });
const response = await configuredClient.chat.completions.create({
  messages: [
    { role: "system", content: "You are an agentic coder." },
    { role: "user", content: "Write a TS function." }
  ]
});

console.log(response.choices[0].message.content);
```

---

## cURL (REST API)

```bash
curl https://api.portkey.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "x-portkey-api-key: $PORTKEY_API_KEY" \
  -H 'x-portkey-config: {"strategy":{"mode":"fallback"},"targets":[{"provider":"anthropic","api_key":"'$ANTHROPIC_API_KEY'","override_params":{"model":"claude-3-5-sonnet-20260217"}},{"provider":"openai","api_key":"'$OPENAI_API_KEY'","override_params":{"model":"gpt-4o"}}]}' \
  -d '{
    "messages": [
      {"role": "system", "content": "You are an agentic coder."},
      {"role": "user", "content": "Write a bash script."}
    ]
  }'
```

---

## Notes
Claude Sonnet 4.6 (identifier: `claude-3-5-sonnet-20260217`) is highly capable but setting up Portkey fallbacks ensures your application stays online even if Anthropic experiences regional outages or rate limits during its massive launch window.
