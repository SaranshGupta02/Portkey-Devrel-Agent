# Observability & Cost Tracking with Qwen3.5-Flash — Tweet Variations

## Tweet 1: Results / Proof

We track $500K of daily AI spend on Portkey.

The teams that control costs do ONE thing differently:

They tag every Qwen3.5-Flash call with metadata.

```python
client = client.with_options(metadata={
    "_user": "user_123",
    "feature": "chatbot",
    "environment": "production"
})
```

Now you can filter by user, feature, or env in the dashboard.

No more mystery LLM bills. #GenAI

**Why this works:** "$500K daily AI spend" establishes authority, and the specific metadata pattern is immediately actionable.

---

## Tweet 2: Quick Tip

Qwen3.5-Flash costs $0.10/M input tokens.

At 1M daily requests, that's $100/day.

If you don't tag requests by user/feature, you can't tell where the spend goes.

Portkey metadata makes this trivial:

→ `"_user": "user_id"` → per-user cost report
→ `"feature": "search"` → per-feature spend
→ `"environment": "prod"` → prod vs staging split

Free at app.portkey.ai #LLM

**Why this works:** The cost math is concrete ($100/day at scale), and the 3 metadata examples are directly copy-paste ready.

---

## Tweet 3: Before / After

Before: Qwen3.5-Flash producing 5M tokens/day.
No idea which feature, which user, which prompt.
Bill arrives. Impossible to attribute.

After: 5 metadata fields in Portkey.
Per-user report. Per-feature breakdown.
Cost anomaly alerts. Full trace replay.

This is $500K/day LLM spend, managed properly.

#BuildInPublic #AIGateway

**Why this works:** The before/after contrast is brutal and real — any team scaling AI has felt this exact pain.

---

## Code Snippets for Screenshots

### code-snippet-1
```python
import os
from portkey_ai import Portkey

client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY"),
    provider="openrouter",
    Authorization=os.getenv("OPENROUTER_API_KEY")
).with_options(metadata={
    "_user": "user_123",      # Per-user cost tracking
    "feature": "chatbot",     # Per-feature spend
    "environment": "production"
})
response = client.chat.completions.create(
    model="qwen/qwen3.5-flash-02-23", messages=[...]
)
# Every call logged + attributed in Portkey dashboard ✨
```

---

## Hashtags

#AIGateway #LLM #GenAI #BuildInPublic

---

## Posting Notes

- **Best times:** Monday, 10 AM IST (start of dev week)
- **Pair with**: screenshot of Portkey analytics dashboard showing per-user cost breakdown
- **Engagement hook**: "How do you currently track LLM costs per feature in production?"
