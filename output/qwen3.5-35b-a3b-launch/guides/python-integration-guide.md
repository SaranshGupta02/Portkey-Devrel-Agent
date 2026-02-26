# Portkey AI Integration Guide: Qwen3.5-35B-A3B via OpenRouter (Python)

## Quick Start

```python
pip install portkey-ai
```

```python
from portkey_ai import Portkey

client = Portkey(
    api_key="PORTKEY_API_KEY",
    provider="openrouter",
    Authorization="OPENROUTER_API_KEY"
)

response = client.chat.completions.create(
    model="qwen/qwen3.5-35b-a3b",
    messages=[{"role": "user", "content": "Hello!"}]
)
print(response.choices[0].message.content)
```

---

## Installation

```bash
pip install portkey-ai
# Python 3.8+ required
```

---

## Authentication

```python
import os
from portkey_ai import Portkey

client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY"),     # From app.portkey.ai
    provider="openrouter",                      # OpenRouter as provider
    Authorization=os.getenv("OPENROUTER_API_KEY")  # Your OpenRouter key
)
```

**Environment variables:**
```bash
export PORTKEY_API_KEY="pk-..."
export OPENROUTER_API_KEY="sk-or-..."
export OPENAI_API_KEY="sk-..."    # Optional, for fallback examples
```

---

## Core Operations

### Chat Completions

```python
response = client.chat.completions.create(
    model="qwen/qwen3.5-35b-a3b",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "Explain MoE architecture in 2 sentences."}
    ],
    max_tokens=200,
    temperature=0.7
)
print(response.choices[0].message.content)
print(f"Tokens: {response.usage.total_tokens}")
```

### Streaming

```python
stream = client.chat.completions.create(
    model="qwen/qwen3.5-35b-a3b",
    messages=[{"role": "user", "content": "Write a Python hello world"}],
    stream=True,
    max_tokens=300
)

for chunk in stream:
    if chunk.choices[0].delta.content:
        print(chunk.choices[0].delta.content, end="", flush=True)
```

### Tool Calling (Agentic)

```python
tools = [{
    "type": "function",
    "function": {
        "name": "get_weather",
        "description": "Get the current weather for a city",
        "parameters": {
            "type": "object",
            "properties": {
                "city": {"type": "string", "description": "City name"}
            },
            "required": ["city"]
        }
    }
}]

response = client.chat.completions.create(
    model="qwen/qwen3.5-35b-a3b",
    messages=[{"role": "user", "content": "What's the weather in Tokyo?"}],
    tools=tools,
    tool_choice="auto"
)

if response.choices[0].finish_reason == "tool_calls":
    tool_call = response.choices[0].message.tool_calls[0]
    print(f"Tool: {tool_call.function.name}")
    print(f"Args: {tool_call.function.arguments}")
```

### Multimodal (Vision)

```python
response = client.chat.completions.create(
    model="qwen/qwen3.5-35b-a3b",
    messages=[{
        "role": "user",
        "content": [
            {"type": "text", "text": "What's in this image?"},
            {"type": "image_url", "image_url": {"url": "https://example.com/image.jpg"}}
        ]
    }]
)
print(response.choices[0].message.content)
```

---

## Advanced Features

### Automatic Fallbacks

```python
fallback_config = {
    "strategy": {"mode": "fallback"},
    "targets": [
        {"provider": "openrouter",
         "Authorization": os.getenv("OPENROUTER_API_KEY"),
         "override_params": {"model": "qwen/qwen3.5-35b-a3b"}},
        {"provider": "openai",
         "Authorization": os.getenv("OPENAI_API_KEY"),
         "override_params": {"model": "gpt-4o"}}
    ]
}

resilient_client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY"),
    config=fallback_config
)
```

### Load Balancing

```python
lb_config = {
    "strategy": {"mode": "loadbalance"},
    "targets": [
        {"provider": "openrouter", "weight": 0.7,
         "override_params": {"model": "qwen/qwen3.5-35b-a3b"}},
        {"provider": "openai", "weight": 0.3,
         "override_params": {"model": "gpt-4o"}}
    ]
}

lb_client = Portkey(api_key=os.getenv("PORTKEY_API_KEY"), config=lb_config)
```

### Observability & Metadata

```python
client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY"),
    provider="openrouter",
    Authorization=os.getenv("OPENROUTER_API_KEY"),
    metadata={
        "_user": "user_123",          # Per-user cost tracking
        "environment": "production",
        "feature": "search",
        "trace_id": "sess-abc-123"    # Links multi-step conversations
    }
)
```

### Semantic Caching

```python
# Add caching to avoid recomputing identical requests
config_with_cache = {
    "cache": {"mode": "semantic", "max_age": 3600},
    "targets": [{"provider": "openrouter",
                 "override_params": {"model": "qwen/qwen3.5-35b-a3b"}}]
}

cached_client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY"),
    config=config_with_cache
)
```

---

## OpenAI SDK Compatibility

Already using the OpenAI SDK? Just change 2 lines:

```python
from openai import OpenAI
from portkey_ai import PORTKEY_GATEWAY_URL, createHeaders

openai_client = OpenAI(
    api_key=os.getenv("OPENROUTER_API_KEY"),
    base_url=PORTKEY_GATEWAY_URL,           # ← Line 1
    default_headers=createHeaders(           # ← Line 2
        api_key=os.getenv("PORTKEY_API_KEY"),
        provider="openrouter"
    )
)

# All existing code works unchanged
response = openai_client.chat.completions.create(
    model="qwen/qwen3.5-35b-a3b",
    messages=[{"role": "user", "content": "Hello!"}]
)
```

---

## Error Handling

```python
from portkey_ai import APIStatusError, APIConnectionError

try:
    response = client.chat.completions.create(
        model="qwen/qwen3.5-35b-a3b",
        messages=[{"role": "user", "content": "Hello!"}]
    )
except APIConnectionError as e:
    print(f"Network error: {e}")
    # Consider triggering a fallback manually
except APIStatusError as e:
    print(f"API error {e.status_code}: {e.message}")
    if e.status_code == 429:
        print("Rate limited — add load balancing config")
    elif e.status_code == 503:
        print("Provider down — add fallback config")
```

---

## Reference

| Parameter | Type | Description |
|-----------|------|-------------|
| `api_key` | str | Portkey API key from [app.portkey.ai](https://app.portkey.ai) |
| `provider` | str | `"openrouter"` for Qwen via OpenRouter |
| `Authorization` | str | Your OpenRouter API key |
| `config` | dict | Advanced routing config (fallbacks, load balancing) |
| `metadata` | dict | Request tags for observability |

**Model ID:** `qwen/qwen3.5-35b-a3b`  
**Context:** 262,144 tokens (up to 1M with extensions)  
**Cost:** $0.25/1M input · $2.00/1M output  
**Throughput:** 173 tok/s

**Full docs:** [portkey.ai/docs](https://portkey.ai/docs)  
**GitHub:** [github.com/Portkey-AI/gateway](https://github.com/Portkey-AI/gateway) ⭐
