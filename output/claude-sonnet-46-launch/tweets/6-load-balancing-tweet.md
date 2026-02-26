# Claude Sonnet 4.6 Load Balancing - Tweet Thread

## Thread

**Tweet 1 (Hook):**
Claude Sonnet 4.6 is so good that your users are going to hammer your app.
Anthropic's rate limits are strict. When you hit them, your app grinds to a halt.

Here is how to seamlessly Load Balance traffic across multiple Anthropic accounts with 0 code changes: 🧵

**Tweet 2:**
The problem: You have a single `ANTHROPIC_API_KEY`.
When 1,000 users start using your Sonnet 4.6 agent simultaneously, Anthropic returns an HTTP 429 (Too Many Requests). Your agents crash.

**Tweet 3:**
Step 1: Funnel your LLM traffic through the Portkey API Gateway.

[screenshot: code-snippet-1]

By replacing the native client with Portkey, you separate your business logic from your infrastructure routing.

**Tweet 4:**
Step 2: Create a Load Balancing strategy across multiple keys.

[screenshot: code-snippet-2]

Portkey natively distributes your Sonnet 4.6 API calls across Key A, Key B, and Key C, drastically expanding your total throughput without Anthropic ever rate-limiting a specific key.

**Tweet 5:**
What you get:
→ 3x, 5x, or 10x your rate limits
→ Round-robin or proportional routing weights
→ Automatic retry on 429 errors
→ Centralized cost tracking across all keys

All handled on the edge, keeping your server blazing fast.

**Tweet 6 (CTA):**
Scale your Sonnet 4.6 traffic infinitely.

Docs & Cookbook: portkey.ai/docs
⭐ Open-source Gateway: github.com/Portkey-AI/gateway

Follow @PortkeyAI to learn how the biggest AI apps scale.

---

## Code Snippets for Screenshots

### code-snippet-1
```python
from portkey_ai import Portkey

# Connect to the AI Gateway
client = Portkey(
    api_key="pk-***",
)
```

### code-snippet-2
```python
client = client.with_options(
    config={
        "strategy": {"mode": "loadbalance"},
        "targets": [
            {"provider": "anthropic", "api_key": "sk-ant-key-1", "weight": 1},
            {"provider": "anthropic", "api_key": "sk-ant-key-2", "weight": 1},
            {"provider": "anthropic", "api_key": "sk-ant-key-3", "weight": 1}
        ]
    }
)

# Portkey transparently cycles requests between Key 1, 2, and 3
response = client.chat.completions.create(
    model="claude-3-5-sonnet-20260217",
    messages=[{"role": "user", "content": "Scale me!"}]
)
# 3x Rate Limits instantly ✨
```

---

## Hashtags

#LoadBalancing #ScalingAI

---

## Posting Notes

- **Best times:** 12 PM
- **Engagement window:** Reply to every comment in the first 30 minutes
- **Visual:** Pair Tweet 1 with the snippet screenshots
- **Follow-up:** Reply to Tweet 1 with the cookbook link after posting
