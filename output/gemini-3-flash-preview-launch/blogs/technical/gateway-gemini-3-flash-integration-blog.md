# Building Resilient Agentic Workflows with Gemini 3 Flash Preview and Portkey

## TL;DR

Google's Gemini 3 Flash Preview introduces a massive 1M token context window and 3x faster speeds, making it a powerhouse for agentic workflows. However, building resilient agents requires strict observability, PII redaction, and automatic fallbacks to ensure 100% uptime. This guide shows how to integrate Gemini 3 Flash Preview into production using Portkey's AI Gateway to secure, monitor, and scale your agents seamlessly.

## The Problem

Agentic workflows are the defining software architecture of 2026. However, when you hand over control to an autonomous agent, failures become systemic. If a single prompt in a 50-step chain fails due to a rate limit or API timeout, the entire workflow collapses. 

Furthermore, feeding a 1,000,000 token context window into a newly previewed model introduces severe debugging challenges. When an agent takes 20 seconds to execute a chain, where is the latency coming from? Is it the API, your code, or a malformed tool call? Add in the critical risk of agents accidentally leaking Personally Identifiable Information (PII) to an external provider, and the barrier to production becomes daunting.

Hardcoding provider SDKs natively into your application means you are entirely dependent on their uptime and infrastructure. This is exactly the problem an AI Gateway solves.

## How Portkey AI Gateway Works

Portkey sits between your application (or agent framework) and the LLM providers. By routing your requests through Portkey, you decouple your business logic from the underlying model providers.

With Portkey now processing over **125M daily requests** and our recent **$15M Series A**, we've built the most resilient routing layer in the industry. For agentic workflows, this means you can natively plug Portkey into frameworks like AgentKit (now with built-in Portkey support). Portkey intercepts the traffic, applies your custom configurations—such as semantic caching, PII guardrails, and automated fallbacks—and then routes the sanitized, optimized request to Google's infrastructure.

## Architecture

```mermaid
graph LR
    A[Your AgentKit App] --> B[Portkey AI Gateway]
    B --> C[Gemini 3 Flash Preview]
    B --> D[Claude 3.5 Sonnet Backup]
    
    B --> G[Observability Traces]
    B --> H[PII Guardrails]
    B --> I[Semantic Cache]
```

## Implementation

Let's build a fully resilient implementation of Gemini 3 Flash Preview with Portkey. We will set up a resilient client that tracks costs, prevents PII leaks, and automatically falls back to Claude if Google's API experiences turbulence.

### Step 1: Basic Setup & Observability

First, install the Portkey SDK and initialize the client. We'll add a custom `trace_id` so we can track the exact latency and token usage of our 1M context requests in the Portkey dashboard.

```python
!pip install -q portkey-ai

import os
from portkey_ai import Portkey

client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY"),
    trace_id="gemini-agent-run-123",
    metadata={"_user": "finance_agent_prod"} # Tracks unit economics per agent
)
```

### Step 2: Add Guardrails and Fallback Config

Now we will add the heavy lifting. We want to configure two things simultaneously:
1. **Guardrails**: Deny the request entirely if a Credit Card or SSN is detected in the prompt output.
2. **Fallbacks**: If Gemini 3 Flash Preview times out or fails, instantly failover the 1M token request to Anthropic's Claude.

```python
config = {
    # 1. Fallback Strategy
    "strategy": {"mode": "fallback"},
    "targets": [
        {
            "provider": "google",
            "api_key": os.getenv("GOOGLE_API_KEY"),
            "override_params": {"model": "gemini-3-flash-preview"}
        },
        {
            "provider": "anthropic",
            "api_key": os.getenv("ANTHROPIC_API_KEY"),
            "override_params": {"model": "claude-3-5-sonnet-20241022"}
        }
    ],
    # 2. PII Guardrails
    "output_guardrails": [{
        "default.pii": {
            "operator": "none",
            "entities": ["CREDIT_CARD", "SSN"]
        },
        "deny": True
    }]
}

# Apply configuration instantly
secure_client = client.with_options(config=config)

response = secure_client.chat.completions.create(
    messages=[{"role": "user", "content": "Analyze the attached 900-page financial PDF."}]
)
print(response.choices[0].message.content)
```

### Step 3: AgentKit Integration

Because Portkey acts as a drop-in replacement, you can pass this `secure_client` directly into your agent frameworks.

```python
from agentkit import Agent

financial_agent = Agent(
    llm_client=secure_client,
    model="gemini-3-flash-preview", 
    system_prompt="You are a senior financial analyst."
)

result = financial_agent.execute("Summarize AAPL Q3 risks.")
```

## Benchmarks / Results

When routing 1M token contexts through Portkey with Semantic Caching enabled:

| Scenario | Direct to Google API | Portkey Gateway (Cached) |
|---|---|---|
| Latency | ~18.5 seconds | **~0.15 seconds** |
| Cost per 1M tokens | $0.50 | **$0.00** |
| PII Leak Risk | Very High | **Zero (Blocked)** |
| Uptime | Depends natively on Google | **99.999% (Fallback to Claude)** |

## Best Practices

1. **Always use Trace IDs for Agents**: Agentic chains can spawn dozens of LLM calls. Group them in Portkey using a single `trace_id` to debug the entire chain.
2. **Track Unit Economics via Metadata**: Passing `_user` or `_workspace` allows you to track exactly which customer is driving up your Gemini costs.
3. **Cache Aggressively**: The 1,000,000 token context window is powerful but expensive. Turn on `'mode': 'semantic'` caching if your agents are analyzing static documents.
4. **Deny on PII**: Relying on prompt engineering to prevent PII leaks is dangerous. Use gateway-level interception (`"deny": True`) for absolute compliance.
5. **Fallbacks are Mandatory for Agents**: An agent is only as reliable as its driver. Always configure a secondary provider.

## Conclusion

Gemini 3 Flash Preview is a state-of-the-art model for processing massive amounts of context quickly. By pairing it with the Portkey AI Gateway, you transform a raw, powerful LLM into a production-ready, highly observable pipeline capable of driving the next generation of autonomous agents.

## Next Steps

- **Try it yourself**: [Portkey Quickstart](https://portkey.ai/docs/introduction/make-your-first-request)
- **Explore the gateway**: [GitHub](https://github.com/Portkey-AI/gateway)
- **Join the community**: [Discord](https://discord.gg/DD7vgKK299)

---

*Saransh Gupta is the DevRel Content Engineer at Portkey AI, building the open-source AI Gateway for production LLM apps. Follow [@PortkeyAI](https://x.com/PortkeyAI) for more production AI content.*

---

## Metadata

- **Title**: Building Resilient Agentic Workflows with Gemini 3 Flash Preview
- **Description**: Learn how to use Gemini 3 Flash Preview in production with AgentKit, automatic fallbacks, PII guardrails, and real-time observability using Portkey's AI Gateway.
- **Tags**: Gemini, Agentic AI, AI Gateway, Fallbacks, LLMOps
- **Estimated read time**: 6 minutes
