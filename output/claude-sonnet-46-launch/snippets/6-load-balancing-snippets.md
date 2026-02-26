# Claude Sonnet 4.6 Load Balancing — Code Snippets

## Overview
These snippets demonstrate how to seamlessly load balance API requests across multiple Anthropic accounts using Portkey. This easily bypasses single-key HTTP 429 rate limits during the high-traffic Claude Sonnet 4.6 launch period.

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
    api_key=os.getenv("PORTKEY_API_KEY")
)

# Distribute traffic evenly across 3 separate Anthropic Workspace Keys
lb_config = {
    "strategy": {"mode": "loadbalance"},
    "targets": [
        {"provider": "anthropic", "api_key": os.getenv("ANTHROPIC_KEY_1"), "weight": 1},
        {"provider": "anthropic", "api_key": os.getenv("ANTHROPIC_KEY_2"), "weight": 1},
        {"provider": "anthropic", "api_key": os.getenv("ANTHROPIC_KEY_3"), "weight": 1}
    ]
}

# Attach config and interact with the Agent
client = client.with_options(config=lb_config)

# Portkey transparently cycles requests between Key 1, 2, and 3
response = client.chat.completions.create(
    model="claude-3-5-sonnet-20260217",
    messages=[
        {"role": "system", "content": "You are a production agent."},
        {"role": "user", "content": "Handle this concurrent request."}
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
  apiKey: process.env.PORTKEY_API_KEY
});

// Distribute traffic across 3 keys
const lbConfig = {
  strategy: { mode: "loadbalance" },
  targets: [
    { provider: "anthropic", api_key: process.env.ANTHROPIC_KEY_1, weight: 1 },
    { provider: "anthropic", api_key: process.env.ANTHROPIC_KEY_2, weight: 1 },
    { provider: "anthropic", api_key: process.env.ANTHROPIC_KEY_3, weight: 1 }
  ]
};

const configuredClient = client.withOptions({ config: lbConfig });

// Portkey automatically round-robins the api_keys under the hood
const response = await configuredClient.chat.completions.create({
  model: "claude-3-5-sonnet-20260217",
  messages: [
    { role: "system", content: "You are a production agent." },
    { role: "user", content: "Handle this concurrent request." }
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
  -H 'x-portkey-config: {"strategy": {"mode": "loadbalance"}, "targets": [{"provider": "anthropic", "api_key": "'$ANTHROPIC_KEY_1'", "weight": 1}, {"provider": "anthropic", "api_key": "'$ANTHROPIC_KEY_2'", "weight": 1}]}' \
  -d '{
    "model": "claude-3-5-sonnet-20260217",
    "messages": [
      {"role": "system", "content": "You are a production agent."},
      {"role": "user", "content": "Handle this concurrent request."}
    ]
  }'
```

---

## Notes
Claude Sonnet 4.6 (identifier: `claude-3-5-sonnet-20260217`) agentic workflows are highly token intensive. If you are using 1M token contexts, you will hit Tokens Per Minute (TPM) tier limits extremely quickly. Distributing your requests across multiple organization keys via Portkey eliminates this bottleneck.
