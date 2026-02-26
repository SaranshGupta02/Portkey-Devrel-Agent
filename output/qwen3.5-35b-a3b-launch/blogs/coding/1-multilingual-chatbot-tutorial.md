# Building a Multilingual Chatbot with Qwen3.5-35B-A3B + Portkey: Step-by-Step

## What We're Building

A production-ready multilingual chatbot that uses Qwen3.5-35B-A3B (201 language support, 262K context) as the brain, Portkey AI Gateway for reliability and observability, and automatic fallback to GPT-4o if needed.

By the end, you'll have:
- A working chatbot that handles 200+ languages
- Automatic failover when OpenRouter is unavailable
- Per-user cost tracking with Portkey metadata
- Streaming responses for better UX

**Why Qwen3.5-35B-A3B for multilingual?** Its RL training across millions of agent environments included global language tasks across 201 languages. At $0.25/1M input tokens, it's 60x more cost-efficient than GPT-4o for multilingual workloads.

---

## Prerequisites

- Python 3.9+
- Portkey API key (free at [app.portkey.ai](https://app.portkey.ai))
- OpenRouter API key (at [openrouter.ai](https://openrouter.ai))

---

## Step 1: Install and Configure

```bash
pip install portkey-ai
```

Set your environment variables:
```bash
export PORTKEY_API_KEY="pk-..."
export OPENROUTER_API_KEY="sk-or-..."
```

Initialize the client:

```python
import os
from portkey_ai import Portkey

client = Portkey(
    api_key=os.getenv('PORTKEY_API_KEY'),
    provider='openrouter',
    Authorization=os.getenv('OPENROUTER_API_KEY')
)

print('✅ Client ready')
```

**What just happened**: Portkey wraps your API calls with observability. Every request is now logged in the Portkey dashboard — latency, token count, cost — with zero extra code.

---

## Step 2: Your First Multilingual Request

```python
response = client.chat.completions.create(
    model='qwen/qwen3.5-35b-a3b',
    messages=[
        {
            'role': 'system',
            'content': 'You are a helpful multilingual assistant. Always respond in the same language the user writes in.'
        },
        {'role': 'user', 'content': '¿Cuál es la capital de Francia?'}  # Spanish
    ],
    max_tokens=100
)

print(response.choices[0].message.content)
# Output: "La capital de Francia es París." (responds in Spanish)
```

Try other languages:
- Japanese: `東京の面積はどのくらいですか?`
- Arabic: `ما هي عاصمة اليابان?`
- Hindi: `फ्रांस की राजधानी क्या है?`

---

## Step 3: Add Streaming for Real-Time UX

```python
def stream_response(user_message: str, user_language: str = 'auto') -> str:
    """Stream a multilingual response from Qwen3.5-35B-A3B."""
    stream = client.chat.completions.create(
        model='qwen/qwen3.5-35b-a3b',
        messages=[
            {
                'role': 'system', 
                'content': 'You are a multilingual assistant. Respond in the user\'s language.'
            },
            {'role': 'user', 'content': user_message}
        ],
        stream=True,
        max_tokens=300
    )
    
    full_response = ''
    for chunk in stream:
        if chunk.choices[0].delta.content:
            token = chunk.choices[0].delta.content
            print(token, end='', flush=True)  # Live streaming output
            full_response += token
    
    print()  # New line after streaming
    return full_response

# Test streaming
result = stream_response('Tell me about the Qwen AI model in 2 sentences.')
print(f'\nFull response ({len(result)} chars)')
```

---

## Step 4: Add Production Reliability (Fallbacks)

```python
# Never go down — if OpenRouter fails, switch to GPT-4o automatically
fallback_config = {
    'strategy': {'mode': 'fallback'},
    'targets': [
        {
            'provider': 'openrouter',
            'Authorization': os.getenv('OPENROUTER_API_KEY'),
            'override_params': {'model': 'qwen/qwen3.5-35b-a3b'}
        },
        {
            'provider': 'openai',
            'Authorization': os.getenv('OPENAI_API_KEY'),
            'override_params': {'model': 'gpt-4o'}
        }
    ]
}

resilient_client = Portkey(
    api_key=os.getenv('PORTKEY_API_KEY'),
    config=fallback_config
)

# This request auto-fails over if Qwen via OpenRouter is unavailable
response = resilient_client.chat.completions.create(
    messages=[
        {'role': 'system', 'content': 'You are a multilingual assistant.'},
        {'role': 'user', 'content': 'Bonjour! Parle-moi de l\'intelligence artificielle.'}
    ],
    max_tokens=200
)

print(f'Model served by: {response.model}')
print(response.choices[0].message.content)
```

---

## Step 5: Add Per-User Observability

Track which users generate the most requests and cost. This is essential for any production SaaS:

```python
def create_user_client(user_id: str, feature: str) -> Portkey:
    """Create a Portkey client tagged to a specific user."""
    return Portkey(
        api_key=os.getenv('PORTKEY_API_KEY'),
        provider='openrouter',
        Authorization=os.getenv('OPENROUTER_API_KEY'),
        metadata={
            '_user': user_id,         # Required for per-user cost breakdown
            'feature': feature,
            'environment': 'production'
        }
    )

# For user "alice" using the "translation" feature
alice_client = create_user_client('alice_123', 'translation')

response = alice_client.chat.completions.create(
    model='qwen/qwen3.5-35b-a3b',
    messages=[
        {'role': 'user', 'content': 'Translate to German: "The future of AI is multilingual."'}
    ],
    max_tokens=100
)
print(response.choices[0].message.content)
print('\n📊 View Alice\'s usage at app.portkey.ai → Logs → Filter: _user=alice_123')
```

---

## Step 6: Build the Complete Chatbot

```python
class MultilingualChatbot:
    """
    Production-ready multilingual chatbot using Qwen3.5-35B-A3B + Portkey.
    Features: streaming, fallbacks, per-user tracking, conversation history.
    """
    
    def __init__(self, user_id: str):
        self.user_id = user_id
        self.history = []
        self.client = Portkey(
            api_key=os.getenv('PORTKEY_API_KEY'),
            config={
                'strategy': {'mode': 'fallback'},
                'targets': [
                    {'provider': 'openrouter',
                     'Authorization': os.getenv('OPENROUTER_API_KEY'),
                     'override_params': {'model': 'qwen/qwen3.5-35b-a3b'}},
                    {'provider': 'openai',
                     'Authorization': os.getenv('OPENAI_API_KEY'),
                     'override_params': {'model': 'gpt-4o'}}
                ]
            },
            metadata={'_user': user_id, 'environment': 'production'}
        )
        self.system_prompt = {
            'role': 'system',
            'content': 'You are a helpful, friendly multilingual assistant. Respond in the user\'s language. Be concise.'
        }
    
    def chat(self, user_message: str) -> str:
        """Send a message and get a streamed response."""
        self.history.append({'role': 'user', 'content': user_message})
        
        messages = [self.system_prompt] + self.history
        
        stream = self.client.chat.completions.create(
            messages=messages,
            stream=True,
            max_tokens=400
        )
        
        response_text = ''
        for chunk in stream:
            if chunk.choices[0].delta.content:
                token = chunk.choices[0].delta.content
                print(token, end='', flush=True)
                response_text += token
        print()
        
        self.history.append({'role': 'assistant', 'content': response_text})
        return response_text


# Demo conversation
bot = MultilingualChatbot('demo_user')
bot.chat('Hello! What can you help me with?')
bot.chat('¿Cuántos idiomas hablas?')  # Spanish: How many languages do you speak?
```

---

## Final Result

You now have a production-ready multilingual chatbot with:
- ✅ Qwen3.5-35B-A3B as the primary model (173 tok/s, 262K context, 201 languages)
- ✅ GPT-4o as automatic fallback
- ✅ Streaming for real-time responses
- ✅ Per-user cost tracking with Portkey metadata
- ✅ Conversation history management

---

## What's Next

- **Add caching**: Use Portkey's semantic cache to avoid re-computing identical translations
- **Add guardrails**: Validate outputs before sending to users
- **Scale with load balancing**: Distribute across multiple OpenRouter API keys
- **Explore prompts**: Use Portkey Prompt Studio to version-control your system prompts

**Resources:**
- [portkey.ai/docs](https://portkey.ai/docs)
- [app.portkey.ai](https://app.portkey.ai) — sign up free
- [github.com/Portkey-AI/gateway](https://github.com/Portkey-AI/gateway) ⭐
