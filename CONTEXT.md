# MASTER CONTEXT — All Projects & History

**Workspace root:** `C:\Users\dell\OneDrive\Documents`  
**Last updated:** Sun Dec 20 2026  
**Purpose:** Append-only context log so any future session can resume without re-discovery. Never delete old entries; correct them in new entries.

---

## TABLE OF CONTENTS

1. [OpenCode Environment & Superpowers](#1-opencode-environment--superpowers)
2. [Project Inventory (all projects)](#2-project-inventory)
3. [Project A: new project class 8 — Muhammad Rahim Portfolio](#3-project-a-new-project-class-8)
4. [Project B: my project — Who Knows Me Better Quiz](#4-project-b-my-project-who-knows-me-better-quiz)
5. [Project C: grade calculator](#5-project-c-grade-calculator)
6. [Project D: login assignment](#6-project-d-login-assignment)
7. [Project E: vibe engerining — REDWIRE game](#7-project-e-vibe-engerining-redwire-game)
8. [Project F: python scripts](#8-project-f-python-scripts)
9. [Project G: HTML TUTORIAL](#9-project-g-html-tutorial)
10. [Project H: Default Project](#10-project-h-default-project)
11. [Project I: project 1 class 4/frontend](#11-project-i-project-1-class-4-frontend)
12. [Security Notes](#12-security-notes)
13. [Machine Quirks & Mistakes to Avoid](#13-machine-quirks--mistakes-to-avoid)
14. [How to Check Context (step by step)](#14-how-to-check-context-step-by-step)
15. [Superpowers Skill Workflow](#15-superpowers-skill-workflow)
16. [Codex Superpowers installation and lessons](#16-codex-superpowers-installation-and-lessons)

---

## 1. OpenCode Environment & Superpowers

### Local credential handling

Keep `OPENROUTER_API_KEY` only in the ignored local `.env` file. Do not write credential values to project notes, chat, logs, or source files.

### General secret rules (from AGENTS.md)
- NEVER commit `.env`; ensure `.gitignore` ignores it.
- Maintain `.env.example` with placeholder variable names only.
- All OpenRouter calls go through server-side `/api/chat`.

---

## 13. Machine Quirks & Mistakes to Avoid (DO NOT REPEAT)

| # | Mistake | Correction |
|---|---------|------------|
| 1 | `opencode --version 2>&1 \|\| echo ...` fails in PowerShell (`\|\|` invalid) | Use `cmd /c "opencode --version"` on Windows |
| 2 | Confusing V1 `plugin` key with V2 `plugins` key | Check `opencode --version` first; V2 = `plugins` (array) |
| 3 | Verifying plugin install by only writing config file | Verify from evidence: cache dir + skill registry + asking "Tell me about your superpowers" |
| 4 | Re-diagnosing `0xC0000409` CLI crash from scratch | Known OpenCode CLI bug on this machine; use **desktop app**; `opencode run` and `opencode auth list` crash silently |
| 5 | Temporarily renaming `opencode.json` | Unloads Superpowers skills until restored + touched (server reloads on file watcher) |
| 6 | Using `~/...` path in `plugins` array | OpenCode does **not** expand `~`; treated as package name, use absolute path or `.opencode/plugins/` |
| 7 | PowerShell wraps native stderr in `NativeCommandError` | Use `cmd /c ... 2>&1` or file redirection for clean exit codes |
| 8 | Hardcoded API keys in `.env` on disk | `.env` is gitignored but the key exists locally — never output it, never commit it |

### Key paths (this machine)
- Global OpenCode config: `C:\Users\dell\.config\opencode\opencode.json(c)`
- Plugin install cache: `C:\Users\dell\.cache\opencode\npm\git-superpowers-*`
- OpenCode logs: `C:\Users\dell\.local\share\opencode\log\opencode.log`
- Workspace: `C:\Users\dell\OneDrive\Documents`

---

## 14. How to Check Context (step by step)

1. **Read this file:** `C:\Users\dell\OneDrive\Documents\new project class 8\CONTEXT.md`
2. **Verify OpenCode version:** `cmd /c "opencode --version"` → expect `opencode v2.6.6`
3. **Verify Superpowers installed:** Read `C:\Users\dell\.config\opencode\opencode.json` → expect `"plugins": ["superpowers@git+https://github.com/obra/superpowers.git"]`
4. **Verify Superpowers skills active:** Ask "Tell me about your superpowers" or use `skill` tool to list loaded skills
5. **Review section 13** (mistakes to avoid) before starting new work
6. **Update this file** after every meaningful task — decisions, commands run, actual output, file paths, open issues, next steps

---

## 15. Superpowers Skill Workflow (mandatory before any action)

Per AGENTS.md standing instructions, invoke skills **before** any response or action:

1. **brainstorming** — before creating features, building components, adding functionality, modifying behavior, or planning anything new
2. **systematic-debugging** — before fixing bugs, test failures, or unexpected behavior
3. **writing-plans** — for multi-step tasks, before touching code
4. **test-driven-development** — before writing implementation code for features/bugfixes
5. **executing-plans** or **subagent-driven-development** — to carry out the plan
6. **verification-before-completion** — before claiming work is complete (check all viewports, themes, chatbot states, no secrets, console errors, `.gitignore`)
7. **requesting-code-review** — before merging/PR
8. **receiving-code-review** — when receiving review feedback

Always announce "Using [skill] to [purpose]" when invoking a skill. Never rationalize skipping a skill.

---

## 16. Codex Superpowers installation and lessons

**Updated:** 2026-12-20

- The upstream obra/superpowers checkout already existed at `C:\Users\dell\.codex\superpowers`; its manifest was version `7.1.0` and included the Superpowers skills.
- Registered that local checkout as the Codex marketplace `superpowers-dev`, then installed `superpowers@superpowers-dev` with the Codex CLI.
- Verified with `codex plugin list --json`: `superpowers@superpowers-dev`, version `7.1.0`, `installed: true`, and `enabled: true`.
- This is a local marketplace installation. It does not prove the plugin is visible in the Codex app's official Plugins browser/settings. The upstream README describes the official app flow as Plugins sidebar → Coding → Superpowers → `+`. Explain this distinction before claiming the app UI installation is complete.
- `/plugins` is the Codex in-product command for opening its plugin browser. The user needs to run it in the Codex UI; this assistant cannot operate that UI directly.
- Superpowers skill instructions are available to the current agent session independently of what the app's plugin settings display.
- Codex CLI commands in this environment need `$env:CODEX_HOME='C:\Users\dell\.codex'` because the sandbox shell reports that it cannot resolve the home directory automatically.
- Read-only CLI listing produced access-denied warnings while cleaning temporary arg0 paths and could not reach the remote plugin catalog; rely on the local installed-plugin record for the local plugin state, not remote marketplace availability.
- Do not repeat the earlier overstatement: say “installed and enabled in local Codex CLI configuration” when that is what was verified. Say “visible in the official app plugin settings” only after confirming it in that UI.

*End of CONTEXT.md. Keep this file as a durable project context log; do not store credentials or full chat transcripts here.*
