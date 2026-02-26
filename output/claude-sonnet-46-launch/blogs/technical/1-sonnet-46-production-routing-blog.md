---
title: "Build Production AI Routing for Claude Sonnet 4.6 with Portkey"
description: "Learn how to use multi-model routing and handle automatic LLM fallbacks for Claude Sonnet 4.6. Keep your agentic apps running when Anthropic goes down."
slug: /blog/claude-sonnet-46-production-routing-python
primary_keyword: "multi-model routing AI gateway python"
secondary_keywords:
  - "automatic retry LLM"
  - "OpenAI alternative fallback anthropic claude"
  - "production AI app observability logging python"
  - "LLM rate limiting retry logic production"
schema_type: TechArticle
faq_schema: true
---

# Build Production AI Routing for Claude Sonnet 4.6 with Portkey

## What We're Building
A robust, production-ready AI agent that seamlessly scales. In this guide, we'll configure dynamic fallbacks, observability, and traffic load-balancing specifically for the newly released Claude Sonnet 4.6 model.

## Why This Matters
Multi-model routing is no longer optional for production AI. When Claude Sonnet 4.6 launched with its agentic capabilities and 1M context window, demand exploded. Relying exclusively on one endpoint risks sudden 429 Rate Limits and ungraceful crashes. 

An **LLM Gateway** is a proxy layer that sits between your application and multiple AI providers, handling routing, retries, and logging automatically. By introducing Portkey, you can handle Sonnet 4.6’s massive traffic smoothly.

## Prerequisites
- Python 3.9+
- Portkey account (get an API key at [app.portkey.ai](https://app.portkey.ai))
- Anthropic API key
- OpenAI API key (for fallback examples)

```bash
pip install portkey-ai
# Tested with: portkey-ai==1.x.x, Python 3.11
```

## Step 1: Initialize the Gateway

First, let's wrap your standard LLM request through the Unified Portkey SDK.

```python
import os
from portkey_ai import Portkey

client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY"),   # ← This is where Portkey intercepts the request
    provider="anthropic",
    Authorization=os.getenv("ANTHROPIC_API_KEY")
)

response = client.chat.completions.create(
    model="claude-3-5-sonnet-20260217",
    messages=[{"role": "user", "content": "Initialize system."}]
)
print(response.choices[0].message.content)
```

## Step 2: Implement Auto-Fallbacks

If Anthropic encounters downtime or rate limits you out, we want Portkey to automatically re-route that exact request to OpenAI’s `gpt-4o`.

```python
fallback_config = {
    "strategy": {"mode": "fallback"},
    "targets": [
        {
            "provider": "anthropic",
            "override_params": {"model": "claude-3-5-sonnet-20260217"},
            "Authorization": os.getenv("ANTHROPIC_API_KEY")
        },
        {
            "provider": "openai",
            "override_params": {"model": "gpt-4o"},
            "Authorization": os.getenv("OPENAI_API_KEY")
        }
    ]
}

resilient_client = client.with_options(config=fallback_config)
# Now resilient_client automatically fails over to OpenAI if Sonnet 4.6 crashes
```

## Step 3: Enable Load Balancing

Rather than failing over, what if you just need more throughput? You can round-robin identical requests across multiple Anthropic Organization keys.

```python
lb_config = {
    "strategy": {"mode": "loadbalance"},
    "targets": [
        {"provider": "anthropic", "api_key": "sk-ant-1", "weight": 1},
        {"provider": "anthropic", "api_key": "sk-ant-2", "weight": 1}
    ]
}

lb_client = client.with_options(config=lb_config)
# Now requests alternate between your two Anthropic keys, doubling throughput
```

## Troubleshooting Common Errors

### `AuthenticationError: 401`
Ensure your `PORTKEY_API_KEY` is completely valid and correctly exported into your terminal session (`export PORTKEY_API_KEY=pk-...`).

### `Fallback not triggering`
When declaring a fallback config, make sure `strategy` is placed at the very top level of the JSON payload. Do not embed it within individual targets. For reference, read the [gateway configuration docs](https://portkey.ai/docs/product/ai-gateway).

## Complete Code

```python
import os
from portkey_ai import Portkey

client = Portkey(api_key=os.getenv("PORTKEY_API_KEY"))

config = {
    "strategy": {"mode": "fallback"},
    "targets": [
        {"provider": "anthropic", "override_params": {"model": "claude-3-5-sonnet-20260217"},
         "Authorization": os.getenv("ANTHROPIC_API_KEY")},
        {"provider": "openai", "override_params": {"model": "gpt-4o"},
         "Authorization": os.getenv("OPENAI_API_KEY")}
    ],
    "retry": {"attempts": 3, "on_status_codes": [429, 500, 502, 503]}
}

resilient_client = client.with_options(config=config)

response = resilient_client.chat.completions.create(
    messages=[{"role": "user", "content": "Execute agent run."}]
)
print("Agent Output:", response.choices[0].message.content)
```

## What's Next

Deploying Claude Sonnet 4.6 securely means treating it as enterprise infrastructure.
- Monitor massive token dumps on the [Observability dashboard](https://portkey.ai/docs/product/observability).
- If Sonnet starts executing rogue code, intercept it with [Guardrails](https://portkey.ai/docs/product/guardrails).
- Want to manage prompts outside your codebase? Read our [Prompt Versioning guide](https://portkey.ai/docs/product/prompt-library).

---

⭐ Explore the [Portkey Gateway on GitHub](https://github.com/Portkey-AI/gateway).
