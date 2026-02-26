# Tracing Gemini 3 Flash - 3-4 Tweet Variations

## Tweet 1: Production Pain Point

Gemini 3 Flash Preview just launched with a 1,000,000 token context window.

That's an incredible amount of data. But when a request takes 15 seconds to return, how do you debug it?

You need full observability. Here is how to trace exactly where the time (and money) goes in 2 lines:

[Snippet below]

**Why this works:** Capitalizes on the most talked-about feature of the model (1M tokens) and points out a hidden downside (latency debugging) that the Gateway solves.

## Tweet 2: Quick Tip

Are you pumping massive transcripts into Gemini 3 Flash Preview?

You need to trace your tokens.

Add `"trace_id"` to your API call in Portkey. It automatically logs the entire prompt, the 1M token payload, latency, and cost in one dashboard.

[Snippet below]

**Why this works:** Highly actionable. Showing a single parameter that unlocks an entire dashboard of value is highly compelling.

## Tweet 3: Results/Proof

When we tested the new Gemini 3 Flash Preview, the 218 tokens/sec speed was real.

But the real magic was tracking it all on the Portkey dashboard.

Every request. Every token. Every millisecond of latency. Fully observable.

Here is the exact code snippet we used:

[Snippet below]

**Why this works:** Uses social proof and transparent benchmarking ("When we tested...") to validate the tool and introduce the solution naturally.

---

## Code Snippets for Screenshots

### code-snippet-1
```python
import os
from portkey_ai import Portkey

client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY"),
    trace_id="gemini-eval-run-123"
)

response = client.chat.completions.create(
    model="gemini-3-flash-preview",
    messages=[{"role": "user", "content": "Explain quantum computing."}]
)
# Open dashboard: View tokens, latency, and full logs ✨
```
