# Claude Sonnet 4.6 Agentic Coding - Tweet Thread

## Thread

**Tweet 1 (Hook):**
Claude Sonnet 4.6 just scored 79.6% on SWE-bench Verified. It is an absolute monster at agentic coding.

But if you give it raw tool access without observability, you are flying completely blind. 

Here is how to monitor every agent action in 2 lines of code: 🧵

**Tweet 2:**
The problem: Agents loop. A lot.
When Sonnet 4.6 decides to retry a tool call 5 times, it gets very expensive, very fast.

If you don't track the entire conversation trace, you won't know *why* it got stuck—or how much that loop just cost you.

**Tweet 3:**
Step 1: Wrap your tool-calling logic with Portkey's Gateway.

[screenshot: code-snippet-1]

Instantly, every tool call, context injection, and system prompt is tracked on a central dashboard.

**Tweet 4:**
Step 2: Use Trace IDs.

[screenshot: code-snippet-2]

By attaching a simple trace ID, you group all those massive agent loops into a single trace.
You can click in and see the exact moment the agent decided to "think", write code, and fail a test.

**Tweet 5:**
What you get:
→ End-to-end agent workflow visibility
→ Latency analysis (why did that tool take 4 seconds?)
→ Tool utilization metrics
→ Error interception

Without changing your agent logic at all.

**Tweet 6 (CTA):**
Give your Agentic Coding workflows the observability they deserve today.

Docs & Cookbook: portkey.ai/docs
⭐ Open-source Gateway: github.com/Portkey-AI/gateway

Follow @PortkeyAI for more agentic tips.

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
# All tool calls are automatically logged ✨
```

### code-snippet-2
```python
client = client.with_options(
    trace_id="agent-loop-pr-review-110",
    metadata={"_user": "ci_runner"}
)

response = client.chat.completions.create(
    model="claude-3-5-sonnet-20260217",
    messages=[...],
    tools=[{"type": "function", "function": {"name": "run_tests"}}]
)
# Logs group up beautifully in the dashboard ✨
```

---

## Hashtags

#AIAgents #AgenticCoding

---

## Posting Notes

- **Best times:** 1 PM
- **Engagement window:** Reply to every comment in the first 30 minutes
- **Visual:** Pair Tweet 1 with a dashboard screenshot of an agent trace
- **Follow-up:** Reply to Tweet 1 with the cookbook link after posting
