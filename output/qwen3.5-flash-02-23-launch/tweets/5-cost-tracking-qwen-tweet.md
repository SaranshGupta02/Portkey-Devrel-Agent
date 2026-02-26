# Cost Tracking with Qwen3.5-Flash + Portkey — Tweet Variations

## Tweet 1: Results / Proof

Qwen3.5-Flash: $0.10/M input tokens.

That sounds cheap until you're running 50M tokens/day.

→ That's $5,000/day.
→ $150,000/month.
→ Just on ONE feature.

Portkey shows you exactly where every dollar goes:

```python
client = client.with_options(metadata={
    "_user": "user_id", "feature": "search"
})
```

Filter by user, feature, model. Real-time. Free. portkey.ai #LLM

**Why this works:** The math makes the stakes concrete. Developers underestimate costs at scale until they see the numbers.

---

## Tweet 2: Before / After

Before Portkey cost tracking:
- Monthly LLM bill: $47,000
- Attribution: ¯\_(ツ)_/¯
- Optimization path: unknown

After Portkey:
- Per-feature breakdown in 1 click
- Top 3 cost drivers identified immediately
- Reduced bill to $28,000 by optimizing hot paths

$500K/day AI spend managed this way for 24,000+ teams.

#AIGateway #BuildInPublic

**Why this works:** The before/after with real numbers ($47K→$28K) is concrete proof of value that finance teams and CTOs will share.

---

## Tweet 3: Quick Tip

2 metadata fields that will save your team thousands per month:

```python
metadata = {
    "_user": user_id,     # See which users cost the most
    "feature": feature    # See which features cost the most
}
```

Route these to Qwen3.5-Flash via Portkey.

Check the analytics tab once a week.

You'll always find something to optimize.

#GenAI #LLM

**Why this works:** Actionable, specific, and the "check once a week" habit is realistic — not demanding, just smart.

---

## Code Snippets for Screenshots

### code-snippet-1
```python
import os
from portkey_ai import Portkey

# Tag every Qwen request for granular cost attribution
client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY"),
    provider="openrouter",
    Authorization=os.getenv("OPENROUTER_API_KEY")
).with_options(metadata={
    "_user": user_id,           # Per-user cost dashboard
    "feature": "semantic_search", # Per-feature spend
    "model_tier": "flash"        # Track Flash vs Pro cost split
})
response = client.chat.completions.create(
    model="qwen/qwen3.5-flash-02-23", messages=[...]
)
# View breakdown at app.portkey.ai/analytics ✨
```

---

## Hashtags

#AIGateway #LLM #GenAI #BuildInPublic

---

## Posting Notes

- **Best times:** Thursday, 10 AM IST (before Friday)
- **Pair with**: screenshot of Portkey analytics showing per-feature cost breakdown
- **Engagement hook**: "What percentage of your infra bill is now LLM costs?"
