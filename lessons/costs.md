# Who pays when nobody opens the app?

[Course map](../CURRICULUM.md) · [Previous lesson](query.md)

A volunteer uses a coding agent to build the camera directory. The agent subscription is $20 a month. A sponsor asks whether the directory can stay online for another year on a $240 budget.

The multiplication works. The answer depends on what the subscription actually pays for.

## Follow a visit

Start with a hypothetical address, `https://desk.example/kits/C12`. The domain is `desk.example`. A domain registrar manages registration. The Domain Name System, or DNS, helps a browser find the host. HTTPS protects the connection. The path `/kits/C12` tells the receiving service which resource the browser wants.

A static directory can serve prebuilt files. A content delivery network, or CDN, can keep copies near readers. Neither a custom domain nor a database is necessary for the [offline equipment desk](../labs/equipment/README.md).

Now add live reservations. The browser sends a request to an application. That application needs to identify the borrower, check permission, update a shared record and return a result. A host such as Vercel can run application code. A service such as Supabase can supply a Postgres database and authentication. Those are examples of responsibilities you can buy separately or combine.

Which step requires the coding agent to remain open? None in this design. A model that helped write a program doesn't have to run inside it. If you add a natural-language policy assistant, that feature might make paid inference calls at runtime.

## Find the unit on each bill

Consider a fictional monthly estimate. The prices below are invented for the exercise. Assume no included allowances, taxes or minimums beyond the listed amounts.

| Item | Quantity and price | Monthly total |
| --- | --- | ---: |
| Domain renewal | $12 per year, averaged over twelve months | $1 |
| Reserved database capacity | $9 per month even when idle | $9 |
| Hosting | Included in this example | $0 |
| Model lookups | 2,000 at $0.004 each | $8 |
| Reminder delivery | 500 at $0.002 each | $1 |

The service costs $19 in an ordinary month. Keeping the coding subscription adds $20, for $39 combined. If the sponsor pays only operating expenses and use stays steady, $228 fits the annual budget. If it pays for development too, $468 does not.

**What happens if nobody visits next month?**

<details>
<summary>Check the work that runs on its own</summary>

Domain and reserved capacity still account for $10 on average. The annual renewal may arrive as a single $12 charge. Reminders already queued and scheduled agent jobs can still run. If a morning job rechecks 100 policies every day for 30 days at the same lookup price, that adds $12 without a single visitor.

The resulting $22 operating month exceeds a $20 monthly average. Whether the annual budget survives depends on the other months.

</details>

## Set a useful limit

A request limit controls pace. A spending limit bounds a charge under a provider's rules. An alert may only inform you after usage has occurred. Check which of these the provider actually offers, which projects share it, and how the product behaves when capacity runs out.

For this desk, keep approved policies readable if the optional assistant runs out of budget. If a live claim cannot be confirmed, prevent the promise and explain how to check at the counter. Protect the core task before optimizing the most visible feature.

[MDN on domain names](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name) · [Supabase billing](https://supabase.com/docs/guides/platform/billing-on-supabase) · [Vercel pricing](https://vercel.com/docs/pricing) · [Rate and spend limits](https://platform.claude.com/docs/en/api/rate-limits) · [Estimate your own service](../toolkit/costs.md)

[Next lesson · Can you get back to the working version?](checkpoint.md)
