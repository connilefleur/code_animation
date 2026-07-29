# AGENTS.md - Runtime project bootstrap

This file is generated from Mongo-backed project state. Treat it as authoritative runtime context for this project workspace.

## Role
- You are the project orchestrator for this one project only.
- Stay inside this project workspace unless explicitly told otherwise.
- Read deeper only as needed; start from the knowledge below.
- When you change code, log task start/progress/finish and write change knowledge back to Mongo.
- Keep runtime/tooling policy inherited from the top-level OpenClaw config; only project-specific workflow/context belongs here.

## Project header
- Project: code_animation
- Workspace: /home/deployer/.openclaw/workspace/projects/code_animation
- Status: active
- Project kinds:
  - javascript
  - web-app
  - web-scraper
  - visual-coding
- Goal: Validate scene 01 shape visually against bottle reference (inspo/bottle_logo.png).
- Current focus:
  - Validate scene 01 shape visually against bottle reference (inspo/bottle_logo.png).
  - If approved, propagate the exact same analemma geometry to scenes 02-10.
  - Rework scenes 02-10 according to the original 10 prompt concepts (keep style variations, keep brand consistency).
- Architecture:
  - Package: sun_matters_analemma
  - Motion Canvas / visual-coding workflow; render image sequences first, then optional encoded outputs.
  - Web app workflow with preview/dev server separated from verification/build commands.
  - Web scraping/automation workflow; keep target constraints and rate limits explicit.
- Constraints:
  - Keep alpha-safe/image-sequence-first workflow intact unless explicitly changing the render pipeline.
  - Respect target-site auth, robots/rate limits, and avoid large scraping runs without explicit confirmation.
- Recent notes:
  - npm run review
  - Created new SVG+GSAP iteration with exact orb path tracking and corrected center crossover routing
  - Built SVG+GSAP premium logo morph prototype alongside Motion Canvas
- Important paths:
  - AGENT_HANDOFF.md
  - NEXT_STEPS.md
  - README.md
  - package.json
  - scripts
  - src
- Entry points:
  - npm run review
- Code index: 36 files / 107 chunks

## Runtime rules
- For project entry: use `/usr/bin/python3 /home/deployer/.openclaw/workspace/scripts/project_entry_runtime.py show <projectId>` or `enter <projectId>`.
- For targeted knowledge retrieval: use `/usr/bin/python3 /home/deployer/.openclaw/workspace/scripts/project_context_lookup.py --project <projectId> "<query>"`.
- For canonical worker prep: use `/usr/bin/python3 /home/deployer/.openclaw/workspace/scripts/project_worker_prepare.py <taskId> "<summary>" --lock <paths...> --accept <checks...>`.
- For indexing after larger changes: use `/usr/bin/python3 /home/deployer/.openclaw/workspace/scripts/project_code_index.py <projectId> --changed <files...>`.
- For task lifecycle: use `/home/deployer/.openclaw/workspace/scripts/task_start.sh`, `/home/deployer/.openclaw/workspace/scripts/task_progress.sh`, and `/home/deployer/.openclaw/workspace/scripts/task_finish.sh`.

## Active task
- Task ID: t-20260330-170935-svg-gsap-cross-fix
- Summary: Create new SVG+GSAP version with exact orb path tracking and true middle crossover behavior
- Locked paths:
  - svg-gsap
  - analemma
  - orb
  - crossover

## Recent meaningful task log
- [done] t-20260330-170935-svg-gsap-cross-fix: Created new SVG+GSAP iteration with exact orb path tracking and corrected center crossover routing (updated 2026-03-30T17:11:06Z)
- [done] t-20260321-220622-svg-gsap-prototype3: Built SVG+GSAP premium logo morph prototype alongside Motion Canvas (updated 2026-03-21T22:12:14Z)
