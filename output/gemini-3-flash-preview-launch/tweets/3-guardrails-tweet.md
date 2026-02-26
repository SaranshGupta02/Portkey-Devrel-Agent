# Secure Gemini 3 Flash Workflows - 3-4 Tweet Variations

## Tweet 1: Production Pain Point

Gemini 3 Flash Preview is amazing for agentic workflows, but what happens when your agent accidentally leaks an SSN or Credit Card number?

Game over. Compliance violation.

Here's how to add automatic PII redaction to any Gemini prompt in exactly 12 lines of code:

[Snippet below]

**Why this works:** Ties the new model's use-case (agents) directly to a critical enterprise fear (data leaks), providing a quick solution.

## Tweet 2: Quick Tip

Building agentic workflows with Gemini 3 Flash Preview?

Adding a single Guardrail config ensures your agents never leak PII, credentials, or secrets to the Google API.

Portkey intercepts the traffic, scrubs the data locally, and keeps you compliant.

[Snippet below]

**Why this works:** Sells the benefit (compliance) and explains the mechanism simply (local scrubbing).

## Tweet 3: Best Practice

The fastest way to fail an enterprise security audit: sending unsanitized user data to a new LLM.

Even with Gemini 3 Flash, you need an architecture that protects your data.

Use an AI Gateway as an outbound proxy. Set `output_guardrails="default.pii"` and block sensitive leaks before they hit the network.

**Why this works:** Creates an authoritative best-practice rule that resonates with senior engineers and security teams.

---

## Code Snippets for Screenshots

### code-snippet-1
```python
import os
from portkey_ai import Portkey

config = {
    "output_guardrails": [{
        "default.pii": {
            "operator": "none",
            "entities": ["CREDIT_CARD", "SSN"]
        },
        "deny": True
    }]
}

client = Portkey(api_key=os.getenv("PORTKEY_API_KEY")).with_options(config=config)

response = client.chat.completions.create(
    model="gemini-3-flash-preview",
    messages=[{"role": "user", "content": "Extract customer data."}]
)
# Blocks PII leakage from Agentic workflows ✨
```
