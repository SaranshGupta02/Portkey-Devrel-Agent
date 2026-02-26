# Cost Tracking with Gemini 3 Flash - 3-4 Tweet Variations

## Tweet 1: Top X List

Google's Gemini 3 Flash Preview is incredibly cheap ($0.50/1M input tokens).

But how do you track spend per user when rolling it out across an entire product?

Here are the 3 steps to implement user-level unit economics:

→ Route via Portkey AI Gateway
→ Add `metadata={"_user": "user_id"}`
→ Watch the cost dashboard populate instantly in real-time

Zero infrastructure needed.

**Why this works:** Addresses the "day 2" problem of deploying cheap models - tracking the economics at scale, giving a clear, fast solution.

## Tweet 2: Quick Tip

$0.50 per 1M input tokens. That's Gemini 3 Flash Preview.

But who is spending those tokens in your app?

Add this 1 line of metadata to your API call, and Portkey will automatically track every cent spent per user, per environment.

[Snippet below]

**Why this works:** Pairs an exciting cost statistic with a practical tip for maximizing the insight into that cost.

## Tweet 3: Comparison

Tracking AI Costs (The old way):
- Parse raw API logs
- Calculate token math manually
- Write custom SQL queries
- Build dashboards from scratch

Tracking AI Costs (The Gateway way):
- Add `_user: user_id` to headers
- Done.

Here's exactly how it looks in Python with the new Gemini 3 Flash Preview:

[Snippet below]

**Why this works:** Appeals to developers who hate building custom billing infrastructure when they want to focus on feature development.

---

## Code Snippets for Screenshots

### code-snippet-1
```python
import os
from portkey_ai import Portkey

# Add cost tracking metadata to every request
client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY")
).with_options(
    metadata={"_user": "user_456", "environment": "production"}
)

response = client.chat.completions.create(
    model="gemini-3-flash-preview",
    messages=[{"role": "user", "content": "Analyze report."}]
)
# Automatically tracks Gemini cost per user ✨
```
