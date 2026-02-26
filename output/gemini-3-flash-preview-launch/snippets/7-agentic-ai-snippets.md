# Agentic AI with Gemini 3 Flash — Code Snippets

## Overview
Gemini 3 Flash Preview is highly optimized for agentic workflows. By integrating Portkey with frameworks like AgentKit, LangChain, and CrewAI, you gain full observability, guardrails, and fallbacks for your autonomous chains.

> **CRITICAL**: The snippets below must be EXTREMELY short (13-14 lines maximum). If longer, they will physically overflow the dashboard renderer. Cut all non-essential boilerplate. Focus purely on the advertised feature.

---

## Python

### Installation
```bash
pip install portkey-ai agentkit
```

### Code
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
```

---

## JavaScript / TypeScript

### Installation
```bash
npm install portkey-ai langchain
```

### Code
```javascript
import Portkey from "portkey-ai";
import { ChatOpenAI } from "@langchain/openai"; // Portkey acts as an OpenAI drop-in

const client = new Portkey({ apiKey: process.env.PORTKEY_API_KEY });

const agentModel = new ChatOpenAI({
  modelName: "gemini-3-flash-preview",
  configuration: {
    baseURL: "https://api.portkey.ai/v1",
    defaultHeaders: client.headers 
  }
});

const response = await agentModel.invoke("Analyze AAPL Q3 earnings.");
```

---

## cURL (REST API)

*Agentic workflows are generally managed via SDKs rather than raw REST calls, but Portkey traces chains using identical headers.*

```bash
curl https://api.portkey.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "x-portkey-api-key: $PORTKEY_API_KEY" \
  -H "x-portkey-trace-id: agent-run-123" \
  -d '{
    "model": "gemini-3-flash-preview",
    "messages": [{"role": "system", "content": "You are an agent."}]
  }'
```

---

## Notes
Integration with AgentKit is a flagship feature for Portkey's 2026 roadmap. This allows complex, multi-step agent actions to be fully audited and protected via a unified gateway without altering core logic.
