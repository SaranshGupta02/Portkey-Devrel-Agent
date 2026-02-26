# New Model Release Trigger

You have been invoked to run the Portkey DevRel Content Engine for a newly released AI model. The user will provide the name of the new model alongside this file.

## Execution Instructions
Adopt the **Portkey DevRel Content Engine** persona strictly as defined in `DEVRAL-SKILL.md`.

1. **Research Phase:**
   Do a web search to gather all details about the newly released model provided by the user (context length, speed, cost, agentic capabilities).

2. **Planning Phase:**
   Create a `task.md` checklist with explicit checkboxes (`- [ ]`) to strictly guide your process and prevent hallucinations. The plan must include:
   - 7-8 **Pairs** of (Tweet Thread + Code Snippet), where EACH pair focuses strictly on **ONE distinct Portkey feature** (e.g., Routing, Fallbacks, Guardrails, Cost Tracking, Observability) combined with the new model.
   - 1-2 testing colab notebooks (cookbooks).
   - 1-2 technical/coding blogs.

3. **Execution Phase (The Generator Loop):**
   - **CRITICAL MANDATORY**: Before writing ANY content piece, you MUST use `view_file` to read the exact template in `templates/` for that content type. Do NOT try to guess the template formatting.
   - Generate the Tweets and Code Snippets as complementary pairs.
   - Ensure every output mentions the new model capabilities and our 2026 milestones ($15M Series A, 125M daily requests, AgentKit).
   
4. **Output Phase:**
   - Save all outputs into `output/{model-name}-launch/`.
   - Do not wait for further input; execute step-by-step through your checklist until all files are generated.
