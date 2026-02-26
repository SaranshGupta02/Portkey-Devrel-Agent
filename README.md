# 🚀 Portkey AI — Content Engine

> An AI-powered content generation engine for **Portkey AI** DevRel — producing cookbooks, tweets, LinkedIn posts, technical blogs, code snippets, coding tutorials, and programming guides at scale.

## 🎯 What This Is

This is a **Claude-powered content engine** (agent skill) specifically built for Portkey AI's developer relations. Feed it a new model release, and it generates production-ready launch content across **7 formats** — all in Portkey's voice, with accurate SDK code, and optimized for each platform.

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
portkey-content-engine/
├── portkey-agent.md                   # Agent runner for individual models
├── weekly-plan-agent.md               # Agent runner for weekly plans
├── DEVRAL-SKILL.md                    # Core instructions for model launches
├── README.md                          # This file
├── weekly-plan-agents/
│   ├── WEEKLY-PLAN-SKILL.md           # Core instructions for weekly plans
│   ├── plans/                         # Weekly content plans
│   └── topics/                        # Weekly trending topics
├── templates/
│   ├── cookbook-template.md           # Jupyter notebook cookbooks
│   ├── tweet-thread-template.md       # X/Twitter threads
│   ├── linkedin-post-template.md      # LinkedIn posts
│   ├── technical-blog-template.md     # Deep-dive technical blogs
│   ├── code-snippet-template.md       # Multi-language code snippets
│   ├── coding-blog-template.md        # Tutorial-style coding blogs
│   └── programming-guide-template.md  # Language integration guides
└── output/
    ├── {model-name}-launch/           # Generated model launch content
    └── week-X/                        # Generated weekly content
```

## 🛠 Content Types

| # | Type | Format | Platform |
|---|------|--------|----------|
| 1 | **Cookbooks** | `.ipynb` | GitHub, Docs |
| 2 | **Tweet Threads** | `.md` | X/Twitter |
| 3 | **LinkedIn Posts** | `.md` | LinkedIn |
| 4 | **Technical Blogs** | `.md` | Blog, Dev.to, Medium |
| 5 | **Code Snippets** | `.md` | Docs, GitHub, Social |
| 6 | **Coding Blogs** | `.md` | Blog, Dev.to |
| 7 | **Programming Guides** | `.md` | Docs |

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

### 1. Set up environment
```bash
export PORTKEY_API_KEY=your_portkey_key
export OPENAI_API_KEY=your_openai_key
```

### 2. Choose your workflow
The engine has two distinct pipelines:
- **Individual Model Launches**: Generates 7-8 Tweet/Snippet pairs + blogs/cookbooks for a specific new model.
- **Weekly Content Plans**: Generates a full week of scheduled content based on `weekly-plan-agents/plans/week-X.md`.

### 3. Run the engine
Open this project in an AI coding assistant (Cursor, Windsurf, AntiGravity, etc.) and use the appropriate shortcut prompt:

**For a New Model Launch:**
```text
@portkey-agent.md Claude 3.5 Sonnet
```
*(Replace `Claude 3.5 Sonnet` with the actual model you want to launch).*

**For a Weekly Content Plan:**
```text
@weekly-plan-agent.md Week 1
```
*(Replace `Week 1` with the target week).*

AntiGravity will automatically read the shortcut trigger, set up its strict task checkboxes, and build the relevant files in isolation.

### 4. Review & publish
All generated content lands in `output/{model-name}-launch/` or `output/week-X/` organized by format.

## 🔑 Key Features

- **7 content formats** from a single topic
- **Portkey SDK-accurate** code in every example
- **Multi-language** snippets (Python, JavaScript, cURL)
- **Platform-optimized** (character limits, hashtags, carousels)
- **Brand-consistent** voice across all content
- **Production-focused** messaging (reliability, observability, scale)

## 📦 Recent Outputs: Model Release Launch

The Content Engine successfully generated the following production-ready assets for a recent model release Launch:

```text
output/new-model-release/
├── blogs/
│   ├── coding/
│   │   └── 2-gpt53-agentic-blog.md
│   └── technical/
│       └── 1-opus-routing-blog.md
├── cookbooks/
│   └── 1-new-models-quickstart.ipynb
├── snippets/
│   ├── 1-opus-setup-snippets.html
│   ├── 1-opus-setup-snippets.md
│   ├── ... (8 snippets)
└── tweets/
    ├── 1-opus-launch-tweet.md
    ├── 2-gpt53-tweet.md
    └── ... (8 tweets)
```

## 📚 Resources

- [Portkey AI Docs](https://portkey.ai/docs/)
- [AI Gateway (GitHub)](https://github.com/Portkey-AI/gateway)
- [Portkey Blog](https://portkey.ai/blog)
- [@PortkeyAI on X](https://x.com/PortkeyAI)
- [Portkey on LinkedIn](https://www.linkedin.com/company/portkey-ai/)

---

*Built with ❤️ to scale Portkey AI's developer community*
