# Fallbacks with Qwen3.5-Flash + Portkey — Tweet Variations

## Tweet 1: Production Pain Point

OpenRouter had a 45-minute outage last month.

Every app using Qwen3.5-Flash directly → down.

Every app using Portkey Gateway → stayed up.

Here's the 5-line config that made the difference:

```python
config = {"strategy": {"mode": "fallback"}, "targets": [
    {"provider": "openrouter", "override_params": {"model": "qwen/qwen3.5-flash-02-23"}},
    {"provider": "openai", "override_params": {"model": "gpt-4o-mini"}}
]}
client = Portkey(api_key="pk-***").with_options(config=config)
# Auto-switches if Qwen fails → zero downtime ✨
```

#AIGateway #LLM

**Why this works:** The specific downtime event (45 min outage) is relatable to any dev who's shipped an AI app, and the code shows the entire solution in 5 lines.

---

## Tweet 2: Quick Tip

You don't need to write retry logic for your AI app.

Portkey does it automatically.

→ Qwen3.5-Flash fails → auto-routes to GPT-4o-mini
→ Retries up to 3x with exponential backoff
→ Full observability on every fallback event

One config. Never write try/except for LLMs again.

portkey.ai/docs #GenAI

**Why this works:** "Never write try/except for LLMs again" is a concrete, relatable benefit that every developer wants.

---

## Tweet 3: Results / Proof

We run 125M LLM requests per day at Portkey.

The #1 reason apps go down?

→ Hardcoded single provider. No fallback.

The fix? 3 lines in your Portkey config:

```python
config = {
    "strategy": {"mode": "fallback"},
    "targets": [
        {"provider": "openrouter"},  # Qwen3.5-Flash primary
        {"provider": "openai"}       # GPT-4o-mini backup
    ]
}
```

$15M Series A. 24,000+ orgs trust us. You should too.

#BuildInPublic #AIAgents

**Why this works:** Social proof (125M daily requests, $15M Series A) combined with the specific solution creates credibility and FOMO.

---

## Tweet 4: Hot Take

Running Qwen3.5-Flash without a fallback is reckless.

I know, harsh.

But at $0.10/M tokens with 1M context, teams are pushing serious workloads to it.

When OpenRouter has downtime — and every provider does — you need a Plan B.

Portkey gives you that in one config.

Change my mind 👇

#GenAI #LLM

**Why this works:** The direct challenge + "change my mind" invites engagement from both agreers and skeptics, and the Qwen3.5-Flash specific angle is timely.

---

## Code Snippets for Screenshots

### code-snippet-1
```python
from portkey_ai import Portkey

config = {
    "strategy": {"mode": "fallback"},
    "targets": [
        {"provider": "openrouter",
         "override_params": {"model": "qwen/qwen3.5-flash-02-23"}},
        {"provider": "openai",
         "override_params": {"model": "gpt-4o-mini"}}
    ]
}
client = Portkey(api_key="pk-***").with_options(config=config)
response = client.chat.completions.create(messages=[...])
# Qwen fails → auto-switches to GPT-4o-mini ✨
```

---

## Hashtags

#AIGateway #LLM #GenAI #Python

---

## Posting Notes

- **Best times:** Tuesday–Thursday, 10 AM–12 PM IST
- **Pair with**: Portkey dashboard screenshot showing a fallback event in the logs
- **Engagement hook**: "Has a provider outage ever killed your production AI app?"
