# Medicine Pickup | Find and compare nearby medicines

Search participating areas across India at any hour. Pharmacy opening hours and responses vary. The service helps people compare reported availability, decide whom to call and choose where to go. A reply describes stock at a particular time. It can change before arrival.

## Example
At 10 pm you send a list of three fictional products. Two shops together quote ₹110. A single shop quotes ₹125. Is saving ₹15 worth another stop? Check when each shop replied. If a price or quantity is outdated, ask again or call the shop before travelling. Sending an enquiry never changes inventory.

Try the same search in a different state. Shops in the first state must disappear. An unsupported area should say “No participating shops here yet.” This is different from “No exact match at participating shops.”

## Start here
1. Read the [requirements](docs/REQUIREMENTS.md) and [four-week roadmap](docs/ROADMAP.md).
2. Review [architecture and the FR-04 plan](docs/ARCHITECTURE.md), [technology comparison](docs/TECH_STACK.md) and [engineering practices](docs/BEST_PRACTICES.md).
3. Check [decisions](docs/DECISIONS.md), [progress](docs/PROGRESS.md), [AI context](AI_CONTEXT.md) and [assistant instructions](AGENTS.md).

## Discovery interview
Use these prompts one at a time. Ask for a specific past experience before describing the proposed app.

1. Who needed the medicine the last time you searched after hours?
2. What did you try first, and how long did it take?
3. Where did the search break down, if at all?
4. If one phone call worked, what would make another tool worth opening?
5. For pharmacy staff, what happened the last time someone asked you to check availability during a busy shift?
6. What information would have prevented an unnecessary trip?

Record anonymous observations, including cases where calling worked better. Do not collect prescriptions or health histories.

## Status
Planning only. No application, real inventory, field study or live coverage. Medicine Pickup is a working title.


## Step 2 · Complete-list comparison
Start with the [actor requirements](docs/REQUIREMENTS.md). Try the three-product example. Compare a single pickup with two cheaper stops, then check what happens when one shop cannot confirm. Open-shop filtering and accessible controls support the same journey. Voice, delivery and prescription images remain future work.
