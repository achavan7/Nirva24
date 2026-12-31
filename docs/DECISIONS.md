# Nirva24 | Decision log

D07 · 31 December 2026 · Prototype choice. Use Node HTTP, plain JavaScript and synthetic data to test comparison and enquiry history locally. Revisit the proposed stack before adding persistent user accounts.

## D06 · Enquiries and comparison
31 Dec 2026 · Project owner · Accepted

Supersedes D02. End the customer journey with comparison, a call or a fresh availability check. Stock can change immediately after a reply. Show the reply time and exclude old quotes from current rankings. Test the freshness interval with pharmacists. A customer action never changes stock.

## D05 · Complete lists
30 Dec 2026 · Project owner · Direction accepted, limits proposed

Compare full lists while supporting after-hours search and accessible controls. Start with one or two shops and one supplier per line. This keeps results explainable but may miss cheaper combinations. Review if lists frequently remain incomplete.

## D04 · Manual refresh
28 Dec 2026 · Product lead · Proposed

Start with manual refresh instead of persistent connections. Customers may miss updates. Reconsider after timing response discovery. Refresh reads saved replies. Recheck asks the shop again.

## D03 · Shared service
28 Dec 2026 · Engineering lead · Proposed, rationale updated 31 Dec

React, Express, PostgreSQL, Prisma and server sessions allow shared replies, access checks and duplicate prevention. A browser-only demo cannot test separate shop accounts reliably. Review after privacy and concurrency tests.

## D02 · Earlier pickup workflow
28 Dec 2026 · Product lead · Superseded by D06 on 31 Dec. Historical design only. No active requirements depend on it.

## D01 · Multi-state audience
28 Dec 2026 · Project owner · Accepted

Use state, city and locality to distinguish places with similar names. Review the extra input steps during usability testing.
