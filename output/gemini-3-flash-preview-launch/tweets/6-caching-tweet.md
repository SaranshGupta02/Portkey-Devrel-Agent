# Semantic Caching with Gemini 3 Flash - 3-4 Tweet Variations

## Tweet 1: Top X List

Gemini 3 Flash Preview is fast, but doing repeated RAG runs on a 1M token context window gets expensive.

Here's how to slash your Google API bill by 90%:

1. Route requests through Portkey
2. Enable Semantic Cache in config
3. Hit the same prompt repeatedly

The result? 1st request goes to Google. The 2nd request is instantly served locally for $0.

**Why this works:** Connects a highly specific usage behavior (repeated large context RAG) with massive potential savings.

## Tweet 2: Quick Tip

Want to reduce latency on your Gemini 3 Flash agentic workflows?

Stop pinging Google for prompts you've already answered.

Add Semantic Caching to your Portkey config in 8 lines of code.

[Snippet below]

**Why this works:** Offers an architecture tip that addresses latency, avoiding repetivie external API calls.

## Tweet 3: Before / After

Before:
- Prompt: Summarize 800 page PDF
- Time: 25 seconds
- Cost: $0.35

After (Semantic Cache):
- Prompt: Summarize 800 page PDF
- Time: 0.1 seconds
- Cost: $0.00

Here's how to implement it instantly:

[Snippet below]

**Why this works:** Highly effective presentation of metrics. Demonstrates real-world impact that forces developers to look.

---

## Code Snippets for Screenshots

### code-snippet-1
```python
import os
from portkey_ai import Portkey

# Enable Semantic Caching for identical or similar requests
client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY")
).with_options(
    config={"cache": {"mode": "semantic"}}
)

# First request hits Google APIs. Second request is instantly cached.
response = client.chat.completions.create(
    model="gemini-3-flash-preview",
    messages=[{"role": "user", "content": "Summarize this 900-page PDF."}]
)
```
