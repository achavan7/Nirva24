# Nirva24 | Architecture and data

The local demo uses server.mjs, index.html and in-memory profile histories. POST /demo selects a fictional profile. POST /enquiries compares simulated quotes immediately. GET /me/enquiries and its detail route scope reads to the chosen profile. POST /me/enquiries/:id/recheck repeats the simulation. The UI flags quotes after five minutes. Pagination, staff roles, real authentication and database tables below are planned.

A visitor selects a locality and exact products → a customer sends an enquiry → pharmacists reply → the customer compares current offers and calls or rechecks.

## Request path
1. GET /listings filters by state, city, locality and exact product. Show verified open shops, including those without a stock feed. Label listings as indicative. Distinguish unsupported area, no open shops and no exact matches.
2. POST /enquiries validates session, quantities, area and retry key. Create the list and invitations together. Target one selected shop or up to three eligible shops initially. Show the count. If nobody replies after 30 seconds, offer additional shops or a wider area with consent. Keep calling available. Silence means unknown.
3. Assigned staff read GET /shops/:id/invitations. Return a reference and product lines only. PUT /invitations/:id/quotes checks assignment, open status, response round and version. Save all line replies and fees together. A stale edit returns 409. An unavailable line has zero packs and no price.
4. POST /invitations/:id/recheck verifies ownership and shop eligibility. Advance the response round once, mark earlier replies historical and show pending. Duplicate retries reuse the same round. Reading history or refreshing the screen sends no new enquiry.
5. Only staff listing edits change displayed inventory. Enquiries and comparisons never change stock.

## Data model
| Entity | Primary key | References and constraints |
|---|---|---|
| Users | id | Unique login, password hash, role |
| Shops | id | State, city, locality, address, public phone, review status, reason and opening status |
| Staff | shop_id + user_id | Assigned shop and pharmacist |
| Products | id | Unique name, maker, strength, form and pack size together |
| Inventory | id | Optional unique shop/product pair, reported packs, price in paise, updated time and version |
| Enquiries | id | Customer, area, created time, unique customer and retry key |
| Lines | id | Enquiry and product unique together, positive packs |
| Invitations | id | Unique enquiry and shop pair, round, status, fee in paise, version |
| Quotes | id | Invitation, round and line unique together, packs, unit price, replied time, version |

One enquiry has many lines and shop invitations. A quote must refer to a line in the same enquiry. A new round needs a fresh reply before its fees or prices count.

## Comparison
Consider each eligible shop and each pair. For each line choose the cheaper exact offer covering all required packs. Skip outdated, superseded, unanswered or insufficient offers and closed or suspended shops. Charge each used shop’s fee once. Compare only complete plans by total or number of stops, using the other measure to break ties. Compare single shops separately so an unnecessary second fee cannot win. Show missing lines and the two-shop limit if coverage fails. Travel costs are excluded.

## FR-04 · My Enquiries
- Add navigation, list, refresh, call and recheck controls. Group by enquiry, then shop. Show item, quantity, reported price, fees, response time and status. Distinguish awaiting response, available, partial, unavailable and recheck needed. A failed refresh must show that the saved view may be outdated.
- GET /me/enquiries and GET /me/enquiries/:id derive identity from the customer session. Filter by customer before joining lines, products, invitations, shops and quotes. Page 20 enquiries at a time by created time and ID descending. Index customer ID, creation time and ID together. Return display fields only.
- Return 200 with a search link in the empty view, 401 for no session, 403 for wrong role and 404 for inaccessible details. Disable private caching and clear the screen on logout.
- Test two accounts, identical timestamps, empty history, failed refresh, duplicate rechecks and stale data. No implementation yet.
