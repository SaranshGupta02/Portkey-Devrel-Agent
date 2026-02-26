# Guardrails with Qwen3.5-Flash + Portkey — Tweet Variations

## Tweet 1: Production Pain Point

Your Qwen3.5-Flash app just output someone's PII.

You didn't know until a user complained.

Portkey Guardrails would have caught it before it ever reached the user:

```python
config = {
    "output_guardrails": [{
        "default.pii": {"operator": "none"},
        "deny": True   # Block response if PII detected
    }]
}
client = client.with_options(config=config)
```

24,000+ orgs protect their LLM outputs this way. #AIGateway

**Why this works:** The first line creates immediate fear/recognition — every AI team has worried about PII leaks. The code shows the instant fix.

---

## Tweet 2: Feature Announcement

Portkey just integrated with Javelin AI Security for native prompt injection detection.

Now your Qwen3.5-Flash outputs are protected by:

→ PII redaction (SSN, email, phone, credit card)
→ Harmful content filtering
→ Prompt injection detection
→ Custom regex-based guardrails
→ Output format validation

All configurable without touching your app code.

portkey.ai/docs/product/guardrails #GenAI

**Why this works:** The Javelin AI Security integration is a real milestone — naming the partner adds credibility and the list format is scannable.

---

## Tweet 3: Quick Tip

Qwen3.5-Flash has a 1M token context window.

That means users CAN inject instructions across very long inputs.

Portkey's guardrails stop prompt injection at the gateway level:

```python
config = {
    "input_guardrails": [{
        "default.prompt_injection_detection": {},
        "deny": True
    }]
}
```

Security that scales to 125M daily requests.

#AIAgents #LLM

**Why this works:** The 1M context angle is unique — longer context = larger attack surface for prompt injection, which is a real and specific concern.

---

## Code Snippets for Screenshots

### code-snippet-1
```python
import os
from portkey_ai import Portkey

config = {
    "output_guardrails": [{
        "default.pii": {"operator": "none"},
        "deny": True    # Block if PII detected in output
    }],
    "input_guardrails": [{
        "default.prompt_injection_detection": {},
        "deny": True    # Block prompt injection attempts
    }]
}
client = Portkey(api_key=os.getenv("PORTKEY_API_KEY")).with_options(config=config)
response = client.chat.completions.create(model="qwen/qwen3.5-flash-02-23", messages=[...])
# PII-safe, injection-protected output ✨
```

---

## Hashtags

#AIGateway #LLM #GenAI #Security

---

## Posting Notes

- **Best times:** Wednesday, 11 AM IST (mid-week tech content)
- **Pair with**: diagram showing Portkey guardrails layer between user and LLM
- **Engagement hook**: "What's your current approach to preventing PII leaks in LLM outputs?"
