# Zero Downtime with Gemini 3 Flash - 3-4 Tweet Variations

## Tweet 1: Production Pain Point

Google's Gemini 3 Flash Preview is incredibly fast (218 tokens/sec).

But what if the API goes down right when your users need it?
Your agentic application stops dead.

Here's how to add automatic fallbacks from Gemini to Claude in 2 minutes: 🧵

**Why this works:** Addresses a real fear (outages) while providing an immediate, authoritative solution using the latest models.

---

## Tweet 2: Quick Tip

Building with the new Gemini 3 Flash Preview?

Add this 10-line config to your code before deploying.

If the Google API ever fails, it automatically reroutes the request to Anthropic's Claude. Zero downtime. Zero user complaints.

[Snippet below]

**Why this works:** Provides massive value in exchange for zero mental effort. The "10-line config" framing makes it irresistible to developers.

---

## Tweet 3: Comparison

Hardcoding APIs:
- 1 provider
- Single point of failure
- App down when they are down

Using an AI Gateway:
- Primary: Gemini 3 Flash Preview
- Fallback: Claude 3.5 Sonnet
- 100% uptime guaranteed

Here's exactly how it looks in Python:

[Snippet below]

**Why this works:** Contrasts the "old, bad way" with the "new, smart way," establishing the author as an authority on resilient architecture.

---

## Code Snippets for Screenshots

### code-snippet-1
```python
import os
from portkey_ai import Portkey

config = {
    "strategy": {"mode": "fallback"},
    "targets": [
        {"provider": "google", "override_params": {"model": "gemini-3-flash-preview"}},
        {"provider": "anthropic", "override_params": {"model": "claude-3-5-sonnet-20241022"}}
    ]
}

client = Portkey(api_key=os.getenv("PORTKEY_API_KEY")).with_options(config=config)

response = client.chat.completions.create(
    messages=[{"role": "user", "content": "Analyze these 900 images."}]
)
# If Gemini fails → auto-switches to Claude ✨
```
