# Super Wassel — Architecture Decisions

This document records the initial architectural guardrails for evolving Super Wassel from a browser-game catalog into a platform for games, community, and competition.

## ADR-001 — Evolve the existing static platform
**Status:** Accepted

**Decision:** Keep the existing HTML, CSS, and JavaScript game pages and central catalog. Improve the current architecture incrementally rather than performing a full rewrite.

**Rationale:** The repository already contains a working catalog and many standalone games. A rewrite would introduce migration risk and delay measurable improvements.

**Consequences:**
- Preserve existing game URLs wherever practical.
- Keep shared catalog metadata centralized.
- Introduce shared utilities only where repeated behavior is demonstrated.
- Reassess the decision only when a concrete requirement cannot be met safely.

## ADR-002 — Keep game execution isolated and intentional
**Status:** Accepted

**Decision:** A game should initialize only when the player chooses to start it. Shared catalog and navigation code must not eagerly initialize every game.

**Rationale:** This protects initial page performance, limits unnecessary resource use, and makes failures easier to isolate.

**Consequences:**
- Lazy-load game-specific code and assets where practical.
- Keep a clear boundary between the platform shell and each game.
- Pause nonessential loops while the page is hidden.
- Preserve a usable loading, error, and restart state.

## ADR-003 — Separate presence from identity
**Status:** Accepted

**Decision:** Realtime presence is an ephemeral indication of active connections. It must not be used as authentication, a persistent player identity, or evidence for leaderboard eligibility.

**Rationale:** A connection can disconnect, reconnect, or be spoofed. Presence and identity have different security and product requirements.

**Consequences:**
- Authenticate users independently when account features are introduced.
- Apply database RLS to all user-owned records.
- Do not infer unique players or verified competitors from presence counts alone.
- Disclose relevant third-party presence processing in privacy documentation.

## ADR-004 — Ranked scores require server-side validation
**Status:** Accepted

**Decision:** Browser-submitted scores are untrusted input. A leaderboard may be presented as ranked/trusted only when its score submissions are validated by a trusted server-side process.

**Rationale:** Client-side JavaScript and local storage can be modified by players.

**Consequences:**
- Define and version a score contract for each ranked game.
- Include a unique run identifier and game/version metadata.
- Enforce authorization, rate limits, duplicate protection, and plausibility checks.
- Use replay/deterministic verification when feasible.
- Keep games without adequate verification out of trusted rankings or label them clearly as casual/unverified.

## ADR-005 — Privacy and moderation precede social features
**Status:** Accepted

**Decision:** Do not launch public profiles, feeds, comments, or messaging without data minimization, access-control tests, privacy controls, reporting, and a moderation workflow.

**Rationale:** Community features create safety and privacy obligations beyond those of a static game catalog.

**Consequences:**
- Public profile data uses an explicit allowlist.
- Never expose service-role secrets in client code.
- Provide clear privacy settings and account deletion/export paths where accounts exist.
- Establish report handling and abuse escalation before enabling user-generated public content.

## ADR-006 — Measure performance before and after changes
**Status:** Accepted

**Decision:** Performance work must include reproducible measurements on representative pages and devices.

**Rationale:** A change that reduces file size can still worsen startup, rendering, or gameplay.

**Consequences:**
- Keep baseline and post-change measurements.
- Track Core Web Vitals, game startup, errors, and mobile behavior.
- Test at least one representative game for every affected game family.
- Avoid introducing paid monitoring services before they are justified.
