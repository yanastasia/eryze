# Acquisition pages

The existing English pages moved mechanically under `app/(en)` to support separate English and Bulgarian root layouts. URLs are unchanged. `components/site/site-document.tsx` preserves the existing providers, fonts, metadata and shell. Bulgarian adds self-hosted Noto Sans (Google Fonts, SIL Open Font License) with Cyrillic subset and localized glyph shaping. Changing language across roots performs a document navigation.

## Routes and content

Published profiles: `/business-websites`, `/property-developers`, `/real-estate`, `/automation`, and `/bg` equivalents. Bulgarian overview `/bg`; contact `/contact` and `/bg/contact`; inquiry notices `/privacy` and `/bg/privacy` (noindex). Campaign variants are served on dedicated routes and use the base page as their canonical URL.

Development-only profiles: `/professional-services`, `/hospitality`, `/fitness-wellness`, `/startups` and Bulgarian equivalents. They return 404 in production, including their OG endpoints, and are absent from sitemap/public navigation. Never change publication status before content and proof approval. Preview them using `pnpm dev`; production preview intentionally hides drafts.

Add an ID and bilingual content to `content/icp/registry.ts`. Set status `preview`, choose a supported visual, write specific FAQs and review both languages. No dynamic CMS or database is used for content. The common renderer and validated dynamic routes handle composition, metadata, structured data and static generation. Existing Pautalia assets and case-study claims are reused; founder rights/factual review remains required. Other diagrams explicitly represent concepts.

## Inquiry integration — launch blocker

Online intake requires an approved live receiver. The repository includes a [Google Workspace receiver and setup guide](../tools/inquiry-receiver/README.md). Without runtime configuration, the preview returns 503 rather than claiming submission. Email preparation is a user-initiated fallback, never a conversion. No real emails, meetings or notifications are sent by tests.

Set server-only `LEAD_INTAKE_URL`, `LEAD_INTAKE_TOKEN`, `LEAD_INTAKE_VERIFIED=true` only after reviewing an existing approved HTTPS receiver. No provider, database, paid service or production credentials were created. Configure runtime secrets through the existing deployment environment; never put the token in NEXT_PUBLIC variables. Verify environment bindings in the actual Cloudflare preview before launch.

The receiver must authenticate the token, validate the version-1 envelope, atomically enforce idempotency with a unique dedupe key and payload hash, and commit before returning `{accepted:true,durable:true,leadId,duplicate,dedupeKey}`. UUID v4 IDs are required. A repeat with the same key/hash returns the original lead ID; a different payload returns 409. Return 429 for durable quotas and 5xx for uncertain acceptance. The HTTP adapter rejects redirects, incomplete acknowledgements and timeouts. Retries retain the original client key. The UI never clears values on failure. After changing a possibly accepted submission, use the email reconciliation path if the receiver reports a conflict.

The route bounds streamed requests, validates same-origin JSON, normalizes and validates fields, checks a honeypot/minimum fill interval, and provides a bounded process-local burst guard. **The guard is not distributed**; the approved receiver must additionally enforce atomic durable quotas and bot controls before live intake. Cloudflare owns the trusted `cf-connecting-ip` header in deployed operation. Contact values are confined to the private receiver envelope, never event payloads or application logs.

The receiver is responsible for durable storage, access controls, retention/deletion, delivery reconciliation and operational notification. Document the chosen retrieval procedure before release: owner signs into approved receiver, reviews `new` inquiries by timestamp/lead ID, reconciles duplicate keys, then records reviewed/qualified/unqualified, booked/attended, proposal and won/lost outcomes. The Google Workspace receiver queues the owner notification and a transactional confirmation describing the next step by email. A live receiver and mail delivery still need a test on the published site.

## Booking, phone and measurement

Verified Google Calendar appointment links and E.164 business phone numbers are optional server configuration; flags default false. Before enabling booking, verify timezone, duration, availability, confirmation and cancellation manually. Clicks indicate intent only. Callback requests can be submitted with the prospect's number without publishing a founder phone number.

No analytics vendor is installed. Measurement is necessary-only by default. With explicit opt-in, bounded UTM identifiers are stored in sessionStorage and propagated across campaign links. First known attribution is retained; arbitrary parameters and click IDs are dropped. Consent preference uses localStorage; changing to necessary-only clears campaign storage. `eryze:acquisition` CustomEvents contain allowlisted context only. No events are dispatched without measurement consent. One new accepted callback emits `callback_requested`, rather than counting both callback and inquiry. Refresh and duplicate acknowledgements do not emit accepted-lead events. Downstream outcomes require authenticated human/provider reconciliation; no fabricated booking confirmations.

The bilingual notice describes the proposed Google Workspace receiver and a 90-day period for inquiries that do not become projects. Review the stated basis, provider disclosures, mailbox handling, and retention before enabling real intake.

## Verification and preview

Use Node 24 (repository requires >=22), pnpm. Commands: `sh tests/acquisition/run.sh`, `pnpm typecheck`, `pnpm lint`, `pnpm build`, `pnpm build:vinext`. Do not run deploy scripts. Tests use built-in Node test runner and existing TypeScript compiler; no dependency was added. Test output is compiled into `/private/tmp/eryze-acquisition-tests`.

Preview: `pnpm dev --hostname 127.0.0.1 --port 3000`. Visual artifacts and width audit are in ignored `output/playwright/`. Production builds require network access at build time for existing Google fonts and the new Cyrillic font. No third-party font request is needed from visitors.

Release requires real receiver acceptance/retry/retrieval verification with synthetic data, distributed anti-abuse configuration, proof approval, privacy review and final mobile accessibility/performance approval. Lighthouse scores are lab targets, not verified field outcomes. No production deployment or ads were activated. Roll back acquisition changes with an isolated patch/revert after preserving pre-existing work; this checkout contained substantial unrelated modifications before implementation.

### Recorded QA

Both Next and vinext production builds passed with Node 24 after copy changes. Acquisition tests: 5 passing. Lint: no errors; 15 pre-existing warnings in ignored visual-source output. Browser viewport audit: 60 checks across 320/375/768/1024/1440, no detected horizontal overflow, one H1 per tested page. Production checks returned 200 for existing home/project/contact and BG routes, 404 for sampled draft and unknown routes. Form failure retained entered values and showed no success. Mobile/desktop screenshots were inspected. Full WCAG certification, comprehensive keyboard/zoom coverage and Lighthouse targets are not established: temporary Lighthouse retrieval failed with npm registry ETIMEDOUT. No performance score is claimed. Final launch still requires the owner configuration/review gates above.

### Pautalia aggregate proof

Owner approved the concise public summary on 2026-12-21: over 15,000 views, 5% conversion and tens of inquiries. Owner confirmed a six-month reporting period; public copy intentionally omits the period and dashboard details. `content/proof/pautalia.ts` is the shared source for all placements. No sales, uplift or causal attribution claims are made. Private screenshots and campaign breakdowns are not included.

## Client feedback

The founder confirmed the selected anonymous quotes and website attribution for three clients. The business website page and its variants show the publishing client’s two quotes. The property developer page and its variants show the residential development client’s two quotes. The Acting Europe Studio case study shows the festival client’s two quotes. The Bulgarian campaign pages use the approved English text, marked as English for assistive technology.

After the founder publishes the release branch, check both language versions of the two campaign pages, their variants, and `/studio/acting-europe` on the live domain. Check for two quotes under one anonymous attribution wherever the section appears.
