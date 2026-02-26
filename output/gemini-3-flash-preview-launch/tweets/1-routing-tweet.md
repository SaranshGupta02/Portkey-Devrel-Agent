# Gemini 3 Flash Routing - 3-4 Tweet Variations

## Tweet 1: Top X List

Google just launched Gemini 3 Flash Preview.

It has a 1,000,000 token context window and is 3x faster. But how do you integrate it without breaking your existing OpenAI app?

Here are 3 steps to route to Gemini instantly:

→ Swap `OpenAI()` for `Portkey()`
→ Set `provider="google"`
→ Change model to `"gemini-3-flash-preview"`

Zero rewrite required.

**Why this works:** Addresses the FOMO of a new model release while solving the main friction point (rewriting code) using a simple list.

---

## Tweet 2: Comparison

Gemini 3 Flash: $0.50 per 1M input tokens.
Gemini 2.5 Pro: Much more expensive.

If you are running high-frequency agentic workflows, you need to switch immediately.

Here is how to route your existing traffic to Gemini 3 Flash in 2 lines of code:

**Why this works:** Highlights the massive cost advantage of the new model and the ease of switching via Portkey.

---

## Tweet 3: Production Pain Point

Your agentic AI app is bleeding money on simple tasks because you hardcoded an expensive LLM.

Gemini 3 Flash Preview just dropped: 1M context, 218 tokens/sec, and only $0.50/1M tokens.

Stop hardcoding. Use an AI Gateway to route traffic dynamically.

[Snippet below]

**Why this works:** Calls out a specific pain point (cost) and provides a concrete, immediate solution using the newest model.

---

## Code Snippets for Screenshots

### code-snippet-1
```python
import os
from portkey_ai import Portkey

client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY"),
    provider="google",
    Authorization=os.getenv("GOOGLE_API_KEY")
)

response = client.chat.completions.create(
    model="gemini-3-flash-preview",
    messages=[{"role": "user", "content": "Analyze these 900 images."}]
)
# Enjoy 1M context at 3x the speed ✨
```
