# BUILD_PLAN — Google Messages for Desktop

<!-- remaining-tally -->
**Remaining:** AGENT 0 · AUTO 0 · HUMAN 0 · ADB 0 · **0 open**
<!-- /remaining-tally -->

Live board. Finished work: [`COMPLETED_TASKS.md`](COMPLETED_TASKS.md).

**Who:** `AGENT` code · `HUMAN` person · `ADB` device · `AUTO` CI/scripts
**State:** 🔲 open · ✅ done · ❌ blocked — reason

Format: `🔲 [AGENT] Short task`. Sequential `[AGENT]` first. Parallel scopes: [`docs/PARALLEL_AGENT_SCOPES.md`](docs/PARALLEL_AGENT_SCOPES.md). `/build` tries HUMAN/ADB after automation; failures go to `HUMAN_BACKLOG.md`.

## Smoke gate (hard stop)

After every `[AGENT]` row: `python3 scripts/agent-run.py watch-agent-gates --once --autofix --scope auto`

After the **last** `[AGENT]`/`[AUTO]` row in a sprint is ✅, do **not** start the next sprint until this exits 0:

```bash
python3 scripts/agent-run.py smoke-sprint --require

```

That command re-smokes **every** ✅ row: no errors or crashes, plus startup time and load order. Details: [`docs/SPRINT_SMOKE.md`](docs/SPRINT_SMOKE.md). Fail → leave the last row open or ❌; fix; re-run. `/gates` wrap-up includes the same check.

---

## Product

**Now:** product **1.12.0** @ `a8cd8dd` (`electron/`) · template **1.4.0**. F-009 signing ✅ locally (self-signed). Electron upgraded to 45.5.0 (Chromium 156). Board: 0 open.

> **Waiting HUMAN leftovers** archived in COMPLETED_TASKS.md @ `162d61d` (working tree).
> **Sprint I — Template 1.4.0** archived in COMPLETED_TASKS.md @ `162d61d` (working tree).
> **Sprint H — Template 1.3.0** archived in COMPLETED_TASKS.md @ `162d61d` (working tree).
> **Ship v1.11.1** tagged @ `79a1e50`. Residual: unsigned until `CSC_LINK` secrets.
> **Ship v1.12.0** @ `a8cd8dd`. Self-signed Windows build ✅ (local PFX). GitHub Release artifacts remain unsigned until CA-signed cert in repo secrets.

### Open PRs (synced)

> Auto-managed on product repos too. Do not hand-edit rows inside the markers.

<!-- open-prs-sync:begin -->
_No open Dependabot or Release Please PRs._
<!-- open-prs-sync:end -->

### Template gaps (synced)

> Auto-managed Monday cron + `sync-template-gaps-build-plan`. Do not hand-edit inside markers. Plan-only — run `/upgrade` then name item numbers.

<!-- template-gaps-sync:begin -->
_No template gaps; .template-version matches upstream (or template maintainer N/A)._
<!-- template-gaps-sync:end -->

### Waiting on a person

_None._

Done on this board: **v1.11.1** · template **1.4.0**. Archive: `COMPLETED_TASKS.md`. Launch update checks stay **off** until signed releases. Scorecard Action is live on `master`.

### Local agent (This Computer)

Standing queue for This Computer. Rows: `🔲 [AGENT][LOCAL] … — scope: path`.

<!-- local-agent-lane:begin -->
- ✅ [AGENT] Upgrade electron 42.11.18 to 45.5.0 — scope: electron/ (news P1, 2026-11-25) https://github.com/electron/electron/releases/tag/v45.5.0
<!-- local-agent-lane:end -->

### Cloud agent (Cursor Cloud)

Standing queue for Cursor Cloud. Rows: `🔲 [AGENT][CLOUD] … — scope: path`.

<!-- cloud-agent-lane:begin -->
_No cloud agent items._
<!-- cloud-agent-lane:end -->


---

## Ongoing Maintenance

Not a checklist. GitHub Monday cron (`.github/workflows/weekly-health-check.yml`) already runs CI wait, security triage, parent template-gap BUILD_PLAN sync (this child board), radar, `update-deps` dry-run, Dependabot leftover list, open-PR BUILD_PLAN sync, and latest-release SBOM. Upgrade-sim stays on the template maintainer repo. `/ship` owns pre-release and the release tag.

If Monday cron is red: Cursor Automation `weekly-maintain`, then Grok Bot 4–5. Do not put those chores back on this board. [`docs/GROK_BOTS.md`](docs/GROK_BOTS.md) · [`docs/CURSOR_AUTOMATIONS.commercial.md`](docs/CURSOR_AUTOMATIONS.commercial.md)

---

## Archive

Older sprints: [`COMPLETED_TASKS.md`](COMPLETED_TASKS.md).

<!-- argus-portfolio-chores:start -->
## Argus portfolio chores

Synced from argus-runner (2026-11-18). Prefer YOLO maintain on the runner; keep these until cleared.

| Status | Venue | Task |
|--------|-------|------|
| 🔲 | `[AUTO][CLOUD]` | Clear open Dependabot alerts |

```text
Repo: edwardlthompson/Google-Messages-For-Desktop
Merge green Dependabot PRs (--squash). Template pin already 1.13.0.
Gate: Dependabot alert count 0.
```
<!-- argus-portfolio-chores:end -->
