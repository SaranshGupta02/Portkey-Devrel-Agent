# Agentic Workflows with Gemini 3 Flash - 3-4 Tweet Variations

## Tweet 1: Top X List

Gemini 3 Flash Preview is purpose-built for agentic workflows with low latency and 1M context.

But integrating it securely into your Agent framework can be painful.

Here's how to drop Portkey into ANY agent framework (AgentKit, LangChain, CrewAI) securely:

1. Import Portkey AI
2. Pass the Portkey client as your LLM driver
3. Inherit 100% of Gateway observability, caching, and guardrails

[Snippet below]

**Why this works:** Plugs the new model directly into the most popular workflows of 2026 (agents), and provides a drop-in integration solution.

## Tweet 2: Hot Take

Building agents natively against the Google API is a mistake.

If the API goes down, your agent dies mid-task.

Always wrap your Agent framework with an AI Gateway. Portkey supports AgentKit natively in our 2026 release, giving your Gemini 3 Flash agents automatic fallbacks directly to Claude 3.5 Sonnet without rewriting a single line of logic.

[Snippet below]

**Why this works:** Uses a bold stance ("building natively is a mistake") to introduce a critical infrastructure best practice. Mentions key 2026 milestone (AgentKit support).

## Tweet 3: Quick Tip

Want to use Gemini 3 Flash Preview inside your AgentKit app?

Don't rewrite your API logic. Just pass the Portkey client as the `llm_client`.

Portkey seamlessly intercepts all agent traffic, giving you full observability and PII redaction instantly.

[Snippet below]

**Why this works:** Very simple and actionable. Highlights a specific tool integration that developers are actively looking for.

---

## Code Snippets for Screenshots

### code-snippet-1
```python
import os
from portkey_ai import Portkey
from agentkit import Agent

# Portkey seamlessly intercepts all AgentKit traffic
client = Portkey(api_key=os.getenv("PORTKEY_API_KEY"))

# Drop-in Portkey client to power your agents with Gemini 3 Flash
agent = Agent(
    llm_client=client,
    model="gemini-3-flash-preview",
    system_prompt="You are a financial analyst agent."
)

result = agent.execute("Analyze AAPL Q3 earnings.")
# Supercharge your agents with full observability & fallbacks ✨
```
