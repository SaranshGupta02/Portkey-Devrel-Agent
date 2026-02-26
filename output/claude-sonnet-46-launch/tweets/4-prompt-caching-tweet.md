# Claude Sonnet 4.6 Prompt Caching - Tweet Thread

## Thread

**Tweet 1 (Hook):**
Claude Sonnet 4.6 just launched and it's blowing minds with a 72.5% score on OSWorld (Computer Use). 

But there's a hidden feature everyone is missing: Prompt Caching. 
You can save 90% on latency and cost when running repetitive agent tasks. 🧵

**Tweet 2:**
The problem: When Sonnet 4.6 uses "Computer Use" to interact with an OS, it takes dozens of screenshots and loops them through the model constantly. 

Standard API calls for this get extremely heavy, slow, and expensive. 

**Tweet 3:**
Step 1: Portkey natively supports Anthropic's Beta Prompt Caching across the Gateway.

[screenshot: code-snippet-1]

Just pipe your request through the Portkey Unified API. Ensure you are sending repeated context (like large system prompts or the previous computer screen states).

**Tweet 4:**
Step 2: Monitor the Caching hits.

[screenshot: code-snippet-2]

Portkey automatically parses the Anthropic usage headers. Head over to the Portkey Dashboard and you'll see a beautiful graph showing exact latency reductions and tokens saved from caching hits.

**Tweet 5:**
What you get:
→ 90% reduction in long-context latency
→ Massive cost savings for Agentic loops
→ Zero configuration overhead
→ Cross-provider metrics in one view

**Tweet 6 (CTA):**
Stop paying full price for repeated context blocks. 

Docs & Cookbook: portkey.ai/docs
⭐ Open-source Gateway: github.com/Portkey-AI/gateway

Follow @PortkeyAI for LLM production optimization tricks.

---

## Code Snippets for Screenshots

### code-snippet-1
```python
from portkey_ai import Portkey

client = Portkey(
    api_key="pk-***",
    provider="anthropic",
    Authorization="sk-ant-***"
)
# Unified gateway API automatically handles Anthropic Caching ✨
```

### code-snippet-2
```python
response = client.chat.completions.create(
    model="claude-3-5-sonnet-20260217",
    messages=[
        {"role": "system", "content": huge_os_instructions_block},
        {"role": "user", "content": "Click the start menu."}
    ],
    metadata={"feature": "computer-use-agent"}
)
# Caching stats are instantly graphed on the Dashboard ✨
```

---

## Hashtags

#PromptCaching #AIOptimization

---

## Posting Notes

- **Best times:** 3 PM
- **Engagement window:** Reply to every comment in the first 30 minutes
- **Visual:** Pair Tweet 1 with the snippet screenshots
- **Follow-up:** Reply to Tweet 1 with the cookbook link after posting
