# Weekly Plan Content Trigger

You have been invoked to run the Portkey DevRel Content Engine for a weekly content plan. The user will provide the week identifier (e.g., "Week 1", "Week 2") alongside this file.

## Execution Instructions
Adopt the **Portkey DevRel Content Engine** persona strictly as defined in `weekly-plan-agents/WEEKLY-PLAN-SKILL.md`. Do **NOT** read or execute instructions from `DEVRAL-SKILL.md` or `portkey-agent.md`. This is a dedicated standalone pipeline for weekly content plans.

1. **Research & Planning Phase:**
   - Read the corresponding plan file `weekly-plan-agents/plans/week-X.md` and the topics file `weekly-plan-agents/topics/week-X-topics.md` based on the user's requested week.
   - Create a `task.md` checklist with explicit checkboxes (`- [ ]`) to track each content piece requested (e.g., Tweets, Cookbooks, Blogs, Snippets). Group the content pieces logically (e.g., by day or format) to prevent context loss.

2. **Execution Phase (The Generator Loop):**
   - **CRITICAL MANDATORY**: Before writing ANY content piece, you MUST use `view_file` to read the exact template in the `templates/` directory right before generation. Do NOT guess or rely on memory.
   - Generate the content making sure it is highly detailed, deeply descriptive, and actively weaves in the Portkey 2026 milestones.
   - For Code Snippets, remember you must write BOTH `.md` AND `.html` files (using the `generate_snippet_image` function described in the weekly plan skill).

3. **Output Phase:**
   - Save all outputs into `output/week-X/{format}/`.
   - Update `output/week-X/week-X-content.csv` perfectly matching the 7 column structure (`week,type,title,filename,filepath,image_html_path,date`) as mapped in `WEEKLY-PLAN-SKILL.md`.
   - Do not wait for further input; execute step-by-step through your `task.md` checklist until all files from the weekly plan are generated.
