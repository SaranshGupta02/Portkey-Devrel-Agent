# 🚀 Portkey AI — Content Engine

> An AI-powered content generation engine for **Portkey AI** DevRel — producing cookbooks, tweets, LinkedIn posts, technical blogs, code snippets, coding tutorials, and programming guides at scale.

## 🎯 What This Is

This is a **Claude-powered content engine** (agent skill) specifically built for Portkey AI's developer relations. Feed it a new model release or a weekly plan, and it generates production-ready content across **7 formats** — all in Portkey's voice, with accurate SDK code, and optimized for each platform.

### The DevRel Value Proposition

| Problem | Solution |
|---------|----------|
| Content creation is slow and inconsistent | Automated engine generates all formats from a single plan |
| Code examples get outdated | Templates enforce latest `portkey_ai` SDK patterns |
| Multi-platform posting is tedious | One topic → cookbook + tweet + LinkedIn + blog simultaneously |
| Brand voice varies across authors | Centralized voice guidelines ensure consistency |
| New features need documentation fast | Topic-driven workflow enables same-day content for launches |

## 📁 Project Structure

```
portkey-devrel-agent/
├── HOW-TO-USE.md                      # ← Quick-reference trigger guide (start here)
├── portkey-agent.md                   # Agent runner for individual model launches
├── weekly-plan-agent.md               # Agent runner for weekly plans
├── DEVRAL-SKILL.md                    # Core content generation instructions
├── README.md                          # This file
├── weekly-plan/
│   ├── WEEKLY-PLAN-SKILL.md           # Core instructions for weekly plans
│   └── plans/                         # Weekly content plans (week-1.md, etc.)
├── templates/
│   ├── cookbook-template.md
│   ├── tweet-template.md
│   ├── linkedin-post-template.md
│   ├── technical-blog-template.md
│   ├── code-snippet-template.md
│   ├── coding-blog-template.md
│   ├── programming-guide-template.md
│   ├── snippet-image-template.html    # Dark theme code card
│   └── snippet-image-template-v2.html # Light theme code card
├── output/
│   ├── {model-name}-launch/           # Generated model launch content
│   └── week-X/                        # Generated weekly content
└── dashboard/                         # Content preview dashboard (npm run dev)
```

## 🛠 Content Types Generated

| # | Type | Format | Platform |
|---|------|--------|----------|
| 1 | **Cookbooks** | `.ipynb` | GitHub, Docs, Colab |
| 2 | **Tweets** | `.md` | X/Twitter |
| 3 | **LinkedIn Posts** | `.md` | LinkedIn |
| 4 | **Technical Blogs** | `.md` | Blog, Dev.to, Medium |
| 5 | **Code Snippets** | `.md` + `.html` + `-v2.html` | Docs, GitHub, Social |
| 6 | **Coding Tutorials** | `.md` | Blog, Dev.to |
| 7 | **Python Guides** | `.md` | Docs |

## 📊 Content Buckets

| Bucket | Focus Area |
|--------|-----------|
| AI Gateway & Routing | Fallbacks, retries, load balancing, configs |
| Observability & Analytics | Logs, traces, dashboards, cost tracking |
| Guardrails & Security | Input/output validation, PII redaction |
| Agent Integrations | OpenAI Agents, CrewAI, LangChain, Agno |
| Advanced Patterns | Caching, MCP Gateway, conditional routing |
| Getting Started | SDK setup, first API call, quickstart |

## 🚀 How to Use

> **See [`HOW-TO-USE.md`](./HOW-TO-USE.md) for the full quick-reference guide.**

### Mode 1 — New Model Launch

```
@portkey-agent.md <model-id> using <provider>
```

Examples:
```
@portkey-agent.md qwen/qwen3.5-35b-a3b using openrouter
@portkey-agent.md google/gemini-3.0-flash using openrouter
@portkey-agent.md claude-sonnet-46 using anthropic
@portkey-agent.md mistral/mistral-large-2 using openrouter
```

The agent researches the model automatically (context, speed, cost, benchmarks) and generates the full launch pack.

### Mode 2 — Weekly Content Plan

Just run the command with the week number — the agent creates the folder and generates all files automatically:

```
@weekly-plan-agent.md Week 1
```

```
@weekly-plan-agent.md Week 2
```

The agent reads the existing plan from `weekly-plan/plans/week-N.md`, creates `output/week-N/`, and populates it with all content types. No manual setup needed.

### Output Structure (per launch)

```
output/{model-name}-launch/
├── tweets/                    ← 4 tweet variations per feature
├── snippets/                  ← .md + dark .html + light -v2.html
├── cookbooks/                 ← .ipynb Jupyter notebooks
├── blogs/technical/           ← deep-dive blog
├── blogs/coding/              ← step-by-step tutorial
├── linkedin/                  ← LinkedIn post
├── guides/                    ← Python integration guide
└── {model}-launch-content.csv ← dashboard-ready log
```

## 📦 Recent Model Launch Outputs

| Model | Provider | Output Folder | Date |
|-------|----------|--------------|------|
| **Qwen3.5-35B-A3B** | OpenRouter | `output/qwen3.5-35b-a3b-launch/` | Feb 26, 2026 |
| **Gemini 3.0 Flash Preview** | Google | `output/gemini-3-flash-preview-launch/` | Feb 2026 |

### Qwen3.5-35B-A3B Launch (`output/qwen3.5-35b-a3b-launch/`)

35B total / 3B active params · 173 tok/s · 262K context · $0.25/1M input via OpenRouter

```
├── tweets/        4 tweets  (Getting Started, Fallbacks, Observability, Load Balancing)
├── snippets/     12 files   (4 topics × md + html + v2.html)
├── cookbooks/     2 notebooks (Integration walkthrough + Agentic + Guardrails)
├── blogs/         2 posts   (MoE Architecture deep-dive + Multilingual chatbot tutorial)
├── linkedin/      1 post
├── guides/        1 Python guide
└── *.csv          Dashboard log (14 rows)
```

### Gemini 3.0 Flash Preview Launch (`output/gemini-3-flash-preview-launch/`)

```
├── tweets/
├── snippets/
├── cookbooks/
├── blogs/
└── *.csv
```

## 🔑 Key Features

- **7 content formats** from a single trigger prompt
- **Dual snippet themes** — dark (Dracula) + light code card HTML images
- **Portkey SDK-accurate** code in every example
- **Multi-language** snippets (Python, JavaScript, cURL)
- **Platform-optimized** (character limits, hashtags, LinkedIn structure)
- **Brand-consistent** voice with 2026 milestones baked in
- **Dashboard-compatible** CSV auto-generated for every launch
- **Auto web-research** — model specs fetched, not guessed

## 🏃 Dashboard

Preview all generated content in the local dashboard:

```bash
cd dashboard
npm install
npm run dev
```

Opens at `http://localhost:3000` (or similar). Pick a launch from the dropdown to browse all content types.

## 📚 Resources

- [Portkey AI Docs](https://portkey.ai/docs/)
- [AI Gateway (GitHub)](https://github.com/Portkey-AI/gateway)
- [Portkey Blog](https://portkey.ai/blog)
- [@PortkeyAI on X](https://x.com/PortkeyAI)
- [Portkey on LinkedIn](https://www.linkedin.com/company/portkey-ai/)

---

*Built with ❤️ to scale Portkey AI's developer community*
