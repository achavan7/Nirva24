# Requirements for medicine pickup

These are target acceptance criteria. The current prototype demonstrates parts of FR-04, FR-13, FR-14, FR-16, FR-20 and FR-21 with simulated responses. See the [README](../README.md) for limits.

## Step 2 · Who does what?

The customer builds a list, compares offers and chooses shops. The pharmacist reports quantities and prices. The administrator controls shop participation. The system routes enquiries, combines replies and flags outdated prices. The system is automation, not a fourth login role.

**Demo scenario.** At 10 pm a customer needs one pack each of A, B and C. Shop 1 offers A and B for ₹80 together. Shop 2 offers C for ₹30. Shop 3 offers all three for ₹125. With no additional fees, the two-stop option costs ₹110 and saves ₹15. The one-stop option saves a trip. If Shop 2 withdraws its offer, the two-stop plan becomes incomplete.

## Problem
A person looking for a particular strength and dosage form at night can call nearby shops. A listing alone cannot tell them if a pack is still available. A wasted trip is the risk. Frequency, time lost and willingness to respond are unknown. The interview was a design exercise. No field results have been collected.

## Customer

### FR-01 · Sign in
As a customer I want a private account to track medicine enquiries.
Given an existing account, when I sign in correctly, then I see my dashboard. Invalid credentials show a generic error and create no session.

### FR-02 · Find an exact match
As a visitor I want to search by state, city, locality, product, strength and form to find potential pickup locations.
Given an open verified shop, when I search, then I see its address and any reported price and timestamp. Where no listing exists, offer an enquiry. Missing state or strength prompts a choice. No matches shows an empty result, never a substitute.

### FR-03 · Enquire at one shop
As a customer I want to ask one shop about an exact product.
Given an open verified shop, when I send a valid quantity after signing in, then I receive an enquiry reference and see Awaiting response. Block invalid quantities and closed shops.

### FR-04 · View my medicine enquiries
As a customer I want to review my own enquiries before travelling.
Given two accounts, when I open My Enquiries, then only my enquiries appear, newest first. Show product, quantity, shop, price, response status and last reply time. Offer search on empty history, clear data on logout and return 404 for another user’s ID.

### FR-05 · Call a pharmacy
As a customer I want to check stock directly before leaving.
Given a published phone number, when I choose Call, then open the dialler for that shop. If missing, show the address and a recheck option for eligible shops.

### FR-14 · Build a medicine list
As a customer I want to enter several products so I can check the whole list at once.
Given exact products, when I add quantities, then I see editable rows with strength, form and pack size. Merge identical rows by adding quantities. Block ambiguous matches and non-positive or fractional packs.

### FR-15 · Ask nearby shops
As a signed-in customer I want to send one enquiry to participating shops so I can avoid repeated calls.
Given a reviewed list and selected area, when I confirm sending, then I see the number of shops contacted (up to three initially) and a pending status. If none are open, explain this immediately and offer an area change. Never send automatically to another area.

### FR-16 · Compare and select
As a customer I want to compare complete options by cost and visits so I can decide what matters more.
Given current replies, when I select an option, then I see each shop, items, quantities, price, fees and total before deciding where to go. Exclude travel costs and label them excluded. Never rank an incomplete quote as cheapest.

### FR-17 · Use accessible controls
As a person shopping alone at night I want to read and operate the whole flow independently.
Given 200% zoom and keyboard-only navigation, when I search, compare and review replies, then all actions remain reachable with visible focus and labelled controls. Missing information and errors must appear as text, never through colour alone.

## Pharmacist

### FR-06 · Set shop status
As a pharmacist I want to pause incoming enquiries when closing.
Given an approved shop, when assigned staff close it, then it disappears from search and stops taking enquiries. Unassigned staff receive 403.

### FR-07 · Update stock
As a pharmacist I want to record available packs and price so search reflects counter sales.
Given an assigned listing, when I save valid values, then the update time changes. Negative values or a stale version leave stock unchanged.

### FR-08 · Review the queue
As a pharmacist I want to see pending enquiries for my shop to answer customers.
Given enquiries at two shops, when I open my queue, then only my shop’s pending enquiries appear, oldest first. A different shop ID is denied.

### FR-09 · Report availability
As a pharmacist I want to answer a single-product enquiry quickly.
Given an assigned enquiry, when I reply, then show available quantity, unit price and timestamp or an explicit unavailable result. Reject negative quantities. Replies never deduct stock.

### FR-10 · Correct a reply
As a pharmacist I want to correct a price or report a sell-out.
Given my shop’s current reply, when I submit a correction, then replace it in current comparisons and show the updated time. Reject edits based on an older version.

### FR-18 · Reply to a list
As a pharmacist I want to quote just the items I can supply so a partial match is still useful.
Given an enquiry for my shop, when I reply, then each line has available packs, unit price and the reply time or is marked unavailable. Reject missing prices for available items and edits from another shop. A quote records what the shop reported.

## Administrator

### FR-11 · Review a shop
As an administrator I want to approve only reviewed demo shops so unverified listings stay hidden.
Given a pending shop, when I approve its synthetic review record, then assigned staff can open it. Incomplete records stay pending.

### FR-12 · Suspend a shop
As an administrator I want to stop new enquiries if a shop reports inaccurate inventory.
Given a verified shop, when I suspend it with a reason, then it is hidden and its quotes leave current comparisons. Missing reasons block suspension.

## System

### FR-13 · Flag outdated information
As the system I must distinguish old replies from fresh ones.
Given a configurable freshness interval, when a reply reaches that age, then label it Recheck needed and exclude it from current totals. Refreshing the page cannot reset its age.

### FR-19 · Route enquiries privately
As the system I must limit each enquiry to verified open shops in the selected area.
Given a request, when I route it, then each shop receives only a reference, product details and quantities. Exclude identity, address and prescription images. Retrying the same submission must not create duplicates. Show unanswered shops separately from declined ones.

### FR-20 · Combine offers
As the system I must find full coverage without counting the same pack twice.
Given valid quotes, when I compare plans, then assign each complete line to one shop, sum unit price times packs plus each shop’s fees once, and show lowest quoted total and fewest visits. Break ties by visits or cost respectively. For the demo consider at most two shops per plan. If no plan qualifies, show missing lines for each partial plan and explain the two-shop limit. Never substitute products.

### FR-21 · Recheck availability
As the system I must allow a customer to ask again without repeating the full search.
Given a previous reply, when its owner enquiries a recheck from an eligible shop, then reopen only that invitation, mark prior prices historical and show Awaiting response. Merge duplicate taps and block repeated sends while awaiting a reply.

## Quality and access
- N01 — Target p95 under two seconds for search and history separately. Run 20 concurrent sessions for five minutes against 10,000 synthetic listings and 1,000 enquiries. Record HTTP durations and error counts. Untested.
- N02 — Retry the same enquiry concurrently 100 times. Expect one enquiry, one invitation per selected shop and unchanged stock.
- N03 — Test anonymous, two customer accounts, two shop staff and an admin against each protected route. Require zero cross-account disclosures. Admin reviews shops only.
- Required for v1 demo — FR-01 through FR-21, seeded accounts and synthetic non-prescription products only. The journey ends with comparison, a call or a recheck.
- Deferred — Real orders, prescriptions and payments need separate operational review. Delivery, matching across more than two shops and forecasts need demand evidence. No emergency response or guaranteed supply.
