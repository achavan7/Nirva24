# Nirva24 | Technology comparison

The running demo uses Node HTTP and plain browser JavaScript for a dependency-free local trial. The table below compares future options.

Proposals from the project interview, pending team review.

| Layer | Need | Options | Proposal | Cost |
|---|---|---|---|---|
| UI | Shared search and queue views | React or plain JS | React for reusable status components | Build tooling |
| API | One place for permissions | Express or Node HTTP | Express for shared middleware | Extra dependency |
| Storage | Multi-shop replies | PostgreSQL or SQLite | PostgreSQL for relational joins and unique invitation keys | Database setup |
| Queries | Schema changes | Prisma or SQL directly | Prisma with explicit conditional updates | Inspect generated queries |
| Identity | Browser-only demo | Server sessions or JWT | Server sessions for easy logout | Session storage |
| Updates | Fresh replies | Manual refresh or Socket.IO | Manual refresh with last checked time | Delayed awareness |
| Location | Multi-state coverage | Area selection or maps | State, city and locality selector | No travel estimates |

## Evidence plan
Read the [PostgreSQL transaction guide](https://www.postgresql.org/docs/current/tutorial-transactions.html) before testing. Run the duplicate enquiry test in [requirements](REQUIREMENTS.md) and compare a manual-refresh demo with a timed notification demo. No experiments have run. Reconsider the update mechanism if users miss replies. See [D03 and D04](DECISIONS.md).

Complete-list comparison needs exact product and price data. Start with deterministic comparison of one- and two-shop plans. Benchmark with fictional replies before considering larger combinations. Voice input is deferred.
