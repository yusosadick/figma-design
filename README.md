# MILLIONAIRECAP

> **Premium MT5 copy-trading platform.** Real broker credentials and real customer funds, so every architectural decision is defensive — audited per commit, multi-agent rule mirror enforced, defense-in-depth on every layer that touches money or credentials. **Phase 1 + Phase 2 shipped — 49 deliverable rounds, 760 backend tests passing, audit 0/0/0/0.**

[![audit](https://img.shields.io/badge/audit-0%2F0%2F0%2F0-brightgreen)](#security)
[![rounds](https://img.shields.io/badge/rounds-49-blue)](promptingSystem/STATUS.md)
[![tests](https://img.shields.io/badge/backend%20tests-760%20passing-brightgreen)](#testing)
[![docs](https://img.shields.io/badge/docs-comprehensive-blue)](DOCUMENTATION.md)

---

## What is MILLIONAIRECAP?

A premium copy-trading platform built on top of MT5 (MetaTrader 5). Users connect their MT5 accounts to our trade-engine over a hardened Hetzner VPS, and our system mirrors trades from vetted master traders into their accounts automatically. Beyond raw copy trading, the platform now ships **six product features** delivered in Phase 2:

| # | Feature | What it does |
|---|---|---|
| 🤖 | **AI Chat Assistant** | Two tiered assistants: **Millie** (gpt-4o-mini for free/basic, gpt-4o for pro/premium) for platform questions; **MarketBot** (Groq Llama 3.3 70B) for paid users' market-context queries. 3-layer prompt-injection defense, daily per-tier caps, a $50/day global spend circuit breaker. |
| 🧠 | **User Code-Upload Bots** | Premium users (or Pro + $50/mo addon) upload Python or MQL5 bot code. Mandatory admin review → maximum-strict Docker sandbox (`--network=none`, read-only root, tmpfs only, cap-drop ALL, seccomp whitelist, 128 MB / 0.5 CPU / 5s timeout, dropped privileges, import-hook). |
| 🔌 | **MT5 Connection Wizard + Exness Affiliate** | 4-step onboarding wizard with broker-server allowlist regex, inline tutorial video, real-time verification through a dedicated Redis queue. 9 affiliate placements with `source_page` funnel tracking, anonymous click logging. |
| 🎓 | **Trading Courses** | Four levels (Beginner free, Intermediate $49, Advanced $99, Senior $199). YouTube nocookie embeds with locked URL params + iframe sandbox. Server-side anti-cheat on progress (12s POST cap, 80% completion threshold), server-side quiz grading, reportlab PDF certificates with public verification URL. |
| 📊 | **Premium Analytics** | P&L overview, drawdown analyzer, Sharpe / Sortino / profit factor / risk-of-ruin (Kelly approximation), per-source attribution, monthly PDF reports. Bundled with Pro / Premium; $19/mo add-on for Basic users. |
| 📧 | **Auth Hardening + Resend Email System** | Email + password ONLY (every OAuth provider disabled in Supabase). Resend SMTP wired through Supabase for auth mail. **26 transactional templates** with HTML + plaintext, suppression list, JWT-signed unsubscribe (90d), preference toggles, admin email log + manual resend. |

Built on the Phase 1 foundation: landing page, auth (5 pages), dashboard (5 pages), admin panel (3 pages + RoleGate), Snipe payments + webhook, trade engine with Redis BLPOP / MT5 instance pool / risk caps / Fernet credential rotation, Cloudflare config-as-code, CI/CD via GitHub Actions, Sentry across all three runtimes.

---

## Stack at a glance

| Layer | Tech | Notes |
|---|---|---|
| Frontend | React 18 + Vite 6 + Tailwind 3.4 + Recharts + FingerprintJS + react-markdown + Monaco | Deployed to Vercel; lazy-loaded chunks per dashboard page; pre-auth bundle ~218 KB gzip |
| Backend | FastAPI 0.115 + Pydantic 2.13 + slowapi + python-jose + Loguru + httpx + openai 1.59 + groq 0.15 + reportlab | Deployed to hardened Hetzner VPS, fronted by Cloudflare; 96 routes mounted (28 Phase 1 + 68 Phase 2) |
| Worker | Python 3.11 + asyncio + Redis BLPOP + Fernet (`cryptography`) + MetaTrader5 (Wine on Linux) | Trade engine + MT5 instance pool + signal executor + verify handler + (separately) bot-executor + bot-scheduler |
| Database | Supabase Postgres + Auth + RLS | **46 migrations** (extensions, profiles, subscriptions, mt5_accounts, trades, payment_logs, audit_log, credential_access_log, helpers, indexes, seed, RPCs, idempotency, chat tables × 4, affiliate, courses × 8, analytics × 5, email × 3, bots × 7) |
| Cache + Queue | Redis (loopback on the VPS, password-protected) | `trade_signals`, `mt5_connect`, `mt5_reconnect`, `mt5_verify_jobs`, `bot_execution_queue`, `dead_letter_jobs`, `persistence_retry`, `chat_spend_usd:*`, `chat_limit:*`, pubsub `trade_closed:*` + `mt5_verify_result:*` |
| MT5 runtime | MetaTrader 5 (Windows binary running under Wine) on the VPS | Per-user instance directories under `/opt/mt5_instances/user_<uuid>/`, LRU pool capped at `MT5_INSTANCE_POOL_MAX=50` |
| Payments | Snipe (HMAC-signed webhooks, idempotency on payment.reference) | Plan SKUs (Basic/Pro/Premium) + addon SKUs (`analytics_addon`, `code_bot_addon`) |
| Email | Resend (transactional) | 26 templates (HTML + plaintext), Supabase SMTP relay for auth mail, bounce / complaint webhook → suppression list |
| Storage | Backblaze B2 (signed URLs) | Bot code (Fernet-encrypted), cert PDFs, analytics report PDFs |
| Edge | Cloudflare (DNS, WAF, rate limits, Always-HTTPS, Tunnel for the VPS backend) | Config-as-code in `infra/cloudflare/*.yaml` + Terraform mirror |
| Observability | Sentry (frontend + backend + worker = 3 separate projects), Loguru JSON logs, BetterStack uptime | Audit-log rows on every admin write |

---

## Quick start (local dev, ~10 minutes)

Prereqs: **Node 20+**, **Python 3.11+**, **Git**, **PowerShell** (Windows) or Bash (macOS / Linux).

```powershell
# 1. Clone
git clone <your-fork-or-this-repo>.git
cd millionairecap

# 2. Verify the multi-agent rule mirror and run the security audit
.\scripts\sync-agent-rules.ps1 -Check    # expect: [OK] synchronized
.\scripts\audit-security.ps1             # expect: 0 CRITICAL / 0 HIGH / 0 MEDIUM / 0 LOW

# 3. Frontend
cd frontend
copy .env.example .env                   # fill in VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY
npm install
npm run dev                              # http://127.0.0.1:5173
cd ..

# 4. Backend (in a second terminal)
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy ..\env-templates\backend.env.example .env  # fill in service-role + Fernet + Snipe / Resend / OpenAI / Groq keys
uvicorn app.main:app --reload            # http://127.0.0.1:8000

# 5. Backend tests
pytest -q                                # expect: 760 passed, 6 skipped

# 6. Worker (in a third terminal, after `redis-server` is running)
cd worker
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env                   # MT5_BACKEND=stub for local dev (no MT5 binary)
python -m worker.worker
```

> **Going to production?** Read [`LAUNCH-GUIDE.md`](LAUNCH-GUIDE.md) for the full setup walkthrough — domain, Supabase, Hetzner, Cloudflare, Resend domain verification with SPF/DKIM/DMARC, Snipe webhook secret, OpenAI + Groq + Backblaze accounts.

---

## Repository layout

```
.
├── .claude/                  Master agent rules + 21 skill modules (sealed)
├── .cursor/                  Mirrored skills for Cursor IDE (kept in sync via scripts/sync-agent-rules.ps1)
├── .github/workflows/        CI gates + Vercel deploy + SSH-to-VPS backend & worker deploy + dependabot
├── backend/                  FastAPI app — api/v1/* routers, services/*, schemas/*, middleware/*, tests/
├── docs/                     Workflow + runbooks + threat model + operations guide (19 docs)
├── env-templates/            Server-side .env templates (manual deploy)
├── frontend/                 React + Vite + Tailwind app — features/*, pages/*, components/*, hooks/*
├── infra/cloudflare/         DNS, WAF, rate limits, Tunnel, zone settings + Terraform mirror
├── infra/docker/             Bot sandbox: Dockerfile.bot-runtime + bot-seccomp.json + bot-import-hook.py
├── infra/systemd/            mt5-fastapi.service, mt5-trade-engine.service, bot-executor.service, bot-scheduler.service
├── projectPrompts/           19 source prompts that drove the build (00-START-HERE through 19-AUTH-EMAIL-SYSTEM)
├── promptingSystem/          Round-based coordination layer — STATUS, locks, handoffs, reports, templates
├── scripts/                  PowerShell tooling — sync, audit, prompting/{lock,status,route}, vps/*, cloudflare-verify
├── supabase/migrations/      46 SQL migrations — every table, RLS, RPCs, materialized views, safe views
├── worker/                   Trade-engine + bot-executor — consumer, MT5 manager, instance pool, signal executor, sandbox
├── .gitattributes            LF for code, CRLF for .ps1, binary for media / fonts
├── .gitignore                .env, node_modules, dist, security-report.md, …
├── vercel.json               SPA rewrites + security headers (HSTS, CSP with youtube-nocookie frame-src, etc.)
├── README.md                 ← you are here
├── DOCUMENTATION.md          Comprehensive build journey + architecture + the AI coordination playbook
└── LAUNCH-GUIDE.md           Step-by-step manual setup: APIs to obtain, DNS to configure, services to provision
```

---

## Key documentation

| File | Read it when… |
|---|---|
| **[`DOCUMENTATION.md`](DOCUMENTATION.md)** | You want to understand HOW this was built — the multi-agent AI coordination system, the round / lock / wave model, the architecture of each layer in detail, the design decisions behind every Phase 2 feature. |
| **[`LAUNCH-GUIDE.md`](LAUNCH-GUIDE.md)** | You want to take this repo from `git clone` to a working production deployment. Step-by-step API signups, env configuration, DNS records, and recommended operating procedures. |
| [`docs/GO-LIVE.md`](docs/GO-LIVE.md) | Cold-launch runbook — final operator checklist before flipping DNS to production. |
| [`docs/SUPABASE-RUNBOOK.md`](docs/SUPABASE-RUNBOOK.md) | Applying migrations, RLS policy verification, rotating service-role key. |
| [`docs/VPS-RUNBOOK.md`](docs/VPS-RUNBOOK.md) | Hetzner provisioning + hardening + deploy — `01_provision.sh` → `02_harden.sh` → `03_deploy.sh`. |
| [`docs/CLOUDFLARE-DEPLOY.md`](docs/CLOUDFLARE-DEPLOY.md) | Cloudflare zone settings, WAF, rate limits, Tunnel-to-VPS. |
| [`docs/resend-setup.md`](docs/resend-setup.md) | Resend domain verification, SPF / DKIM / DMARC records, Supabase SMTP wiring. |
| [`docs/courses-runbook.md`](docs/courses-runbook.md) | Adding new courses, uploading videos as YouTube Unlisted, content review workflow. |
| [`docs/code-bot-runbook.md`](docs/code-bot-runbook.md) | Admin review SOP for user-uploaded bots (P0 / P1 / P2 priorities). |
| [`docs/code-bot-threat-model.md`](docs/code-bot-threat-model.md) | Full STRIDE analysis of the user-code-bot sandbox. |
| [`docs/incidents.md`](docs/incidents.md) | Severity definitions + comms templates + common scenarios. |
| [`docs/secret-rotation.md`](docs/secret-rotation.md) | Rotation cadence + procedure per secret (Fernet `MultiFernet` flow included). |
| [`.claude/CLAUDE.md`](.claude/CLAUDE.md) | Master agent rules — the cardinal NEVERs every AI contributor must follow. |
| [`promptingSystem/STATUS.md`](promptingSystem/STATUS.md) | Full 49-round ledger + recent events. |

---

## Operational commands

All commands run from the repo root unless noted otherwise.

| Command | Purpose |
|---|---|
| `.\scripts\sync-agent-rules.ps1 -Check` | Verify `.claude/` and `.cursor/` skill mirrors are synchronized. |
| `.\scripts\sync-agent-rules.ps1` | Apply sync (run after editing skills in either tree). |
| `.\scripts\audit-security.ps1` | 12-skill security audit. **Must report 0 CRITICAL / 0 HIGH before any production deploy.** |
| `.\scripts\prompting\status.ps1` | Coordination dashboard — active locks, open round, last commits. |
| `.\scripts\prompting\check-conflicts.ps1` | Flag rogue edits outside an active lock's path list. |
| `.\scripts\cloudflare-verify.ps1` | Confirm Cloudflare zone settings match the YAML source of truth. |
| `cd backend && pytest -q` | Backend test suite (expect 760 passed, 6 skipped). |
| `cd frontend && npx vite build` | Production build into `frontend/dist/`. |
| `cd frontend && npx eslint src --max-warnings 0` | Frontend lint (must be 0 warnings). |
| `cd worker && pytest -q` | Worker test suite (156 passed). |

---

## Security

- **Audit:** Run `.\scripts\audit-security.ps1` before every commit. **36 consecutive clean rounds** — 0 CRITICAL / 0 HIGH / 0 MEDIUM / 0 LOW across the entire codebase.
- **Skill modules** (sealed source of truth in `.claude/skills/`, mirrored into `.cursor/rules/`):
  - **Security (12):** authentication-jwt, supabase-rls, payment-security-snipe, api-security-fastapi, input-validation-injection, mt5-credentials-protection, frontend-security-react, vps-server-hardening, cloudflare-edge-security, dependency-supply-chain, monitoring-incident-response, secrets-management
  - **Design (9):** design-tokens, typography-rules, button-system, form-input-system, theme-system-darklight, animation-motion, gradient-system, loading-skeleton-states, layout-responsive-spacing
- **Cardinal rules** (full list in [`.claude/CLAUDE.md`](.claude/CLAUDE.md)):
  - Never hardcode secrets
  - Never trust client input
  - Never skip RLS on Supabase tables
  - Never trust client-submitted prices for payments
  - Never store unencrypted MT5 passwords
  - Never expose `service_role` keys to the frontend
  - Never bypass authentication on protected endpoints
  - Never commit `.env`, only `.env.example`
  - Never deploy without running the security audit
- **Vulnerability disclosure:** `frontend/public/.well-known/security.txt` (RFC 9116, Expires 2027-04-10).
- **Threat models on file:** `docs/code-bot-threat-model.md` (full STRIDE on the bot sandbox), `docs/incidents.md` (severity matrix + comms templates).

---

## Testing

```powershell
# Backend
cd backend ; .\.venv\Scripts\Activate.ps1 ; pytest -q     # 760 passed, 6 skipped in ~100s

# Worker
cd worker ; .\.venv\Scripts\Activate.ps1 ; pytest -q       # 156 passed in ~4s

# Frontend
cd frontend ; npx eslint src --max-warnings 0 ; npx vite build
```

The 6 skipped tests are docker-gated sandbox-escape probes (require `MILLIONAIRECAP_RUN_DOCKER_TESTS=1` + a running Docker daemon — exercised in the staging-pipeline pre-prod gate).

---

## Build coordination & AI workflow

This repo was built by a **fleet of AI worker chats** orchestrated by a Main chat through a round-based coordination system. **49 rounds shipped across 4 days** (2026-05-10 → 2026-05-13) — Phase 1 (R0-R29 + R28b) for the foundation, Phase 2 (R30-R48) for the six product features.

- `promptingSystem/STATUS.md` — live ledger of every round
- `promptingSystem/locks.json` — exclusive path locks per active worker
- `promptingSystem/handoffs/` — per-round briefs generated by the Main chat
- `promptingSystem/reports/` — per-round completion reports written by the worker
- `scripts/prompting/{route,lock-acquire,lock-release,status,check-conflicts}.ps1` — the coordination tooling

The full playbook — including the 18-sub-round / 3-wave model used in Phase 2 — is documented in **[`DOCUMENTATION.md`](DOCUMENTATION.md)** under "The AI Coordination System".

---

## License

TBD — placeholder. Treat the repository as proprietary until a LICENSE file is committed.

---

**MILLIONAIRECAP** — built with discipline, audited per commit, shipped ready.
