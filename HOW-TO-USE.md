# 🚀 How to Use the Portkey Content Engine — Quick Reference

Two ways to trigger content generation. Pick the one that matches your goal.

---

## Mode 1: Generate Content for a New Model (via OpenRouter or any provider)

**When to use:** A new model just dropped and you want a full launch pack — tweets, snippets, cookbooks, blogs, LinkedIn post, Python guide.

### Prompt format

```
@portkey-agent.md <model name> using <provider>
```

### Examples

```
@portkey-agent.md qwen/qwen3.5-35b-a3b using openrouter
```

```
@portkey-agent.md google/gemini-3.0-flash using openrouter
```

```
@portkey-agent.md claude-sonnet-46 using anthropic
```

```
@portkey-agent.md mistral/mistral-large-2 using openrouter
```

**What gets generated automatically:**

```
output/{model-name}-launch/
├── tweets/           ← 4 standalone tweets (4 formats)
├── snippets/         ← 4 snippet packs (.md + .html + -v2.html each)
├── cookbooks/        ← 2 Jupyter notebooks (.ipynb)
├── blogs/
│   ├── technical/    ← 1 deep-dive technical blog
│   └── coding/       ← 1 step-by-step tutorial
├── linkedin/         ← 1 LinkedIn post
├── guides/           ← 1 Python integration guide
└── {model}-launch-content.csv   ← Dashboard-ready log
```

---

## Mode 2: Generate a Full Week of Content

**When to use:** You want a scheduled week of content across multiple Portkey features (not tied to a specific model release).

### Prompt format

```
@weekly-plan-agent.md Week <N>
```

### Examples

```
@weekly-plan-agent.md Week 1
```

```
@weekly-plan-agent.md Week 2
```

The content plan for each week lives in `weekly-plan/plans/week-N.md`. Edit that file first to define the week's topics and content types before triggering the agent.

**What gets generated automatically:**

```
output/week-N/
├── tweets/
├── snippets/
├── cookbooks/
├── blogs/
├── linkedin/
└── guides/
```

---

## Tips

| Scenario | Prompt to use |
|----------|--------------|
| New model on OpenRouter | `@portkey-agent.md <model-id> using openrouter` |
| New Anthropic model | `@portkey-agent.md claude-4-sonnet using anthropic` |
| New Google model | `@portkey-agent.md gemini-3-ultra using google` |
| Weekly scheduled content | `@weekly-plan-agent.md Week 3` |
| Recreate one piece only | Describe it directly: `Generate just the tweet pack for gemini-3-flash via portkey` |

- The agent **automatically researches** the model (context length, cost, speed, benchmarks) — you don't need to provide specs.
- Output always goes into `output/{slug}-launch/` so it never overwrites existing content.
- The CSV file is auto-created for the dashboard to pick up immediately.
