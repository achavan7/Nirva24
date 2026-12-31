# Nirva24 | Engineering practices

Run node --test demo.test.mjs for local comparison and API tests. The following practices also cover the planned full application.

- Group by domain. Use names such as listMyEnquiries and compareOffers. Validate location, product identifiers, strength, pack size and whole quantities on the server.
- Derive identity and shop assignment from the session. Exclude personal details from shop invitations. Keep secrets outside Git and health information out of logs.
- Store money in integer paise and timestamps in UTC. Show local reply times. A refresh must never make an old price appear new.
- Distinguish no shops, no reply, insufficient quantity, sold out and connection failure. Keep errors readable at 200% zoom. Support keyboard navigation.
- Reuse submission keys on retries. Reject outdated edits. Compare inventory before and after sending, replying, viewing and rechecking. Expect identical values.
- Test ₹110 across two shops against ₹125 at one. Withdraw the ₹30 line and verify that only the ₹125 plan remains complete. Repeat with a closed shop and with an old quote.

## Verification
Check each requirement for success, invalid input and access restrictions. Review staged changes with git diff --cached --check. No separate build or lint step.
