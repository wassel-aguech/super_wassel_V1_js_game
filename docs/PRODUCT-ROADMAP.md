# Super Wassel — Product & Engineering Roadmap

**Product direction:** Games + Community + Competition  
**Approach:** evolve the existing static HTML/CSS/JavaScript platform incrementally. Do not rewrite the site or migrate frameworks without evidence that the current architecture blocks a required capability.

## Product principles
1. Keep games fast, accessible, mobile-friendly, and playable without mandatory registration.
2. Treat player trust, privacy, fair competition, and moderation as core product features.
3. Measure before optimizing; ship small, reversible changes and verify them.
4. Prefer free, maintainable infrastructure while traffic and product-market fit are being validated.

## Phase 0 — Establish a reliable baseline (P0)
- Record the current production commit, hosting setup, game catalog, routes, assets, and third-party services.
- Run Lighthouse on representative pages (home, a lightweight game, and a heavy game) on mobile and desktop.
- Check Core Web Vitals, console/network errors, broken links, missing assets, responsive layouts, keyboard navigation, and basic accessibility.
- Verify sitemap, robots.txt, canonical URLs, Open Graph metadata, and indexing behavior for game pages.
- Audit Supabase configuration and Row Level Security (RLS). Never expose service-role credentials in browser code.
- Review privacy/cookie disclosures against actual analytics, presence, authentication, and advertising behavior.
- Save a reproducible before-measurement report before changing performance-sensitive code.

**Exit criteria:** baseline report exists; critical broken routes, security exposures, and production errors are triaged.

## Phase 1 — Performance and reliability (P1)
- Resize and compress oversized images; prefer AVIF/WebP with sensible fallbacks and explicit dimensions.
- Keep below-the-fold images lazy-loaded; prioritize only the actual hero/LCP asset.
- Load each game only after a deliberate player action; avoid eagerly initializing unrelated game scripts.
- Audit duplicated scripts/styles and remove duplication only after checking dependencies.
- Use versioned static assets and deliberate cache headers; ensure HTML can update without stale asset mismatches.
- Pause nonessential animation and game loops when the document is hidden; resume safely on return.
- Profile Canvas games for frame time, object cleanup, event listener leaks, and mobile memory pressure.
- Add repeatable smoke/regression checks for catalog links and game startup.

**Exit criteria:** no regression in game startup; measured improvements on representative mobile pages; critical console errors eliminated.

## Phase 2 — Discovery, SEO, and localization (P2)
- Make English the initial default for new global-facing content; provide Arabic and French experiences.
- Use locale-aware routes (for example /en/, /fr/, /ar/) only as part of a consistent routing plan.
- Add correct translated titles/descriptions, canonical URLs, hreflang, Open Graph metadata, and sitemap entries.
- Support RTL layout for Arabic without breaking game controls or canvas coordinates.
- Avoid thin, duplicate, or automatically translated pages that add no player value.
- Build useful category pages and descriptive game pages around genuine gameplay information.

**Exit criteria:** each indexable page has one clear canonical URL and correct language metadata; key flows work in LTR and RTL.

## Phase 3 — Community foundations (P3)
- Keep guest play available; make account creation optional until a feature genuinely needs it.
- Introduce accounts only with a clear purpose: display name, avatar, saved favorites, and cross-device progress where supported.
- Define public profile fields with an explicit allowlist. Do not publish email, private identifiers, or sensitive account data.
- Add privacy settings, account export/deletion flows, and clear consent before collecting optional data.
- Add report/block controls and a documented moderation process before launching public feeds, comments, or direct messaging.
- Treat online presence as ephemeral activity only; presence is not proof of identity or skill.

**Exit criteria:** RLS and authorization tests pass; users can understand and control what is public; abuse-report handling is operational.

## Phase 4 — Fair competition (P4)
- Start with personal bests and leaderboards only for games with a defined, testable score contract.
- Define a per-game score schema and version it. Record game ID/version, run ID, score, and server receipt time.
- Validate ranked submissions server-side. Never trust a score merely because browser JavaScript submitted it.
- Apply authentication/authorization, rate limits, duplicate-run protection, plausibility checks, and audit logging.
- Use replay or deterministic verification where feasible; otherwise label the leaderboard as casual/unverified or exclude the game from ranked play.
- Add daily/weekly challenges after score integrity and reset rules are reliable.
- Publish transparent rules for ties, resets, disqualification, and appeals.

**Exit criteria:** ranked games have documented validation rules and automated abuse tests; unverified games cannot enter trusted rankings.

## Phase 5 — Sustainable monetization (P5)
- Protect gameplay: no intrusive ad overlays during active play and no deceptive controls.
- Test ad placement only after measuring page speed, retention, and user experience.
- Clearly disclose advertising, analytics, cookies, and relevant third-party data processing.
- Consider sponsorships or optional cosmetic/community features only when they do not create pay-to-win advantages.
- Track revenue alongside retention, successful game starts, and performance—not in isolation.

**Exit criteria:** monetization has documented UX/performance guardrails and does not compromise fair competition.

## Product metrics
- Successful game starts / game-page visits.
- Time to interactive gameplay and game-load duration by device class.
- Returning players and sessions with a completed game run.
- Core Web Vitals and client-side error rate.
- Locale distribution and organic search landing-page performance.
- Ranked submission acceptance/rejection rates and suspected abuse.
- Reports handled within the moderation target.
- Revenue per session alongside retention and game-start rate.

## Delivery rules
- Work in small pull requests with a clear scope and rollback path.
- Do not add a dependency or paid service without documenting why it is needed.
- Do not change game scoring or controls as part of unrelated performance work.
- Verify changes on desktop and mobile, and on at least one representative game from each affected game family.
- Update this roadmap when evidence changes priorities.
