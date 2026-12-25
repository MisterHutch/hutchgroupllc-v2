# Customer acquisition: website delivery

Initiative: HG-WEB-2026-09 · Owner: Hutch Group LLC · Started: 2026-09-29
Updated: 2026-10-16 · Lead Flow Starter and initial AI demand assets released; measured demand and paid conversion remain unverified.

The current commercial direction is [the October 16 market and revenue plan](docs/MARKET_REVENUE_DIRECTION_2026-10-16.md). [The growth implementation plan](docs/GROWTH_IMPLEMENTATION_PLAN.md) and [Phase 1 status](docs/PHASE_1_STATUS.md) preserve release and measurement context; the earlier `HUTCHGROUP_GROWTH_PLAN.md` is historical.

| ID | Scope | Acceptance | Status |
|---|---|---|---|
| HG-WEB-101 | Consolidate homepage | One pain story, concise services and process, consistent review CTA | Released; public readback verified |
| HG-WEB-102 | Show how the work is done | Optional working-roles disclosure and accurate Ops demonstration | Released; public readback verified |
| HG-WEB-103 | Pain selection | Three keyboard-accessible choices preselect an editable review priority | Released; local regression checks passed |
| HG-WEB-104 | Proof | Real Ops capture, sample-data disclosure, approved founder portrait | Ops proof released; portrait pending owner asset |
| HG-WEB-105 | Review path | Shorter form with saved, email-status, error, and retry states | Released; controlled intake verified |
| HG-WEB-106 | Follow-up and attribution | Review persists with allowlisted attribution; email acceptance distinguished from inbox receipt | Verified with controlled submissions and owner-confirmed receipt |
| HG-WEB-107 | Local campaign | Preserve the lead-follow-up URL and improve its buyer path | Released; local SEO check passed |
| HG-WEB-108 | Distribution and measurement | Campaign drafts, tagged links, outcome tracking, dashboard review | Draft material exists locally; Search Console baseline and dashboard readback pending; external distribution not verified |
| HG-WEB-201 | Resources foundation | Useful resource hub, clear authorship, mobile access, internal links, review path | Released; public route 200, local browser and SEO checks passed |
| HG-WEB-202 | Work foundation | Accurate Ops walkthrough with sample-data disclosure; reusable customer-story evidence template | Released; customer outcome publication awaits evidence and permission |
| HG-WEB-203 | Roofing entry page | Roofing-specific estimate-to-job workflow, relevant links and FAQs | Released; priority to revisit with Search Console and customer demand |
| HG-WEB-204 | HVAC entry page | HVAC-specific inquiry-to-dispatch workflow, relevant links and FAQs | Released; priority to revisit with Search Console and customer demand |
| HG-WEB-205 | Founder proof | Approved photograph and concise relevant background | Waiting for owner-provided asset and approval |
| HG-WEB-206 | Search and analytics baseline | Three-month Search Console Web export; GA4 and Vercel dashboard events | Waiting for authenticated data; Vercel aggregate API returned `404 Web Analytics not found` |
| HG-WEB-207 | Homepage skyline backdrop | Faint full Minneapolis silhouette across the opening section, readable on desktop and mobile | Released; placement and fitted scale merged in PRs #17 and #19 |
| HG-WEB-208 | First substantive resources | Choose topics from observed search demand and buyer questions; publish two original, authored resources with clear next steps | Next after baseline review; topics and outcome claims not yet validated |
| HG-WEB-209 | Calculator and distribution | Ungated, assumption-labeled calculator; draft channel copy; verify tracking and publication separately | Planned after first resources and measurement readback |

The Phase 1 source, plan, and closeout merged through GitHub PRs [#12](https://github.com/MisterHutch/hutchgroupllc-v2/pull/12), [#11](https://github.com/MisterHutch/hutchgroupllc-v2/pull/11), and [#13](https://github.com/MisterHutch/hutchgroupllc-v2/pull/13). Production route readback passed after the merge. No customer result, paid engagement, dashboard aggregation, or external campaign publication is implied by this backlog.

Phase 2 page foundations and the initial card skyline merged through [PR #14](https://github.com/MisterHutch/hutchgroupllc-v2/pull/14). Production deployment `dpl_5hEfXGQPqhLiaBJmoToHXs7fNrMh` is READY and serves `hutchgroupllc.com`; public readback returned 200 for all four pages and the skyline asset, and 404 for internal documentation. The next evidence priority is the verified Search Console property's three-month Web export and authenticated analytics dashboard readback before selecting additional resource topics or making traffic claims.

The skyline was extended across the full homepage hero in [PR #17](https://github.com/MisterHutch/hutchgroupllc-v2/pull/17). The production CSS and SVG asset returned 200, and the new hero backdrop rule was confirmed live.

The fitted full-skyline treatment merged through [PR #19](https://github.com/MisterHutch/hutchgroupllc-v2/pull/19). On October 13, production deployment `dpl_8WeetzkWe1ChQ3nZLKuc1fFHsLEJ` was READY; the homepage, four Phase 2 routes, and skyline asset each returned 200. See [the October 13 handoff](docs/SESSION_HANDOFF_2026-10-13.md) for verified status, workspace boundaries, and the next-session pickup order.

Next priority order: (1) obtain the verified Search Console property's three-month Web export and read authenticated GA4/Vercel dashboards; (2) choose and publish the first two substantive resources using that evidence; (3) build the ungated calculator and prepare distribution with event validation. Founder photography and customer-result publication remain dependent on owner-provided assets and permission. A `404 Web Analytics not found` aggregate API response is not evidence of zero visits.

## October 14, 2026 — AI Demand Capture and Business Agent campaign release

Website [PR #22](https://github.com/MisterHutch/hutchgroupllc-v2/pull/22) merged as `2c9d653f250be441d9a827d8a0f19a7e40ca7b35`. Production Vercel READY; public HTTP 200 for homepage, digital menu, both original campaign guides, and the ungated calculator. CI passed. Public readback is not a full interactive browser QA or a conversion measurement.

- **HG-WEB-210 Digital menu:** Released à-la-carte options, illustrative prices, selectable plan and Opportunity Review handoff.
- **HG-WEB-211 Campaign offers:** Released homepage AI Demand Capture Pilot and Business Agent Activation with Ops demo deep links.
- **HG-WEB-212 Resources:** Released two authored campaign guides; topic choice not derived from verified Search Console demand.
- **HG-WEB-213 Calculator:** Released browser-local, ungated hypothetical missed-lead calculator; no entered figures are sent to analytics.
- **HG-WEB-214 Distribution:** Drafted the content and partner kit on PR #26. Publication and outreach **have not happened**.
- **HG-WEB-215 Attribution/analytics:** Dashboard validation and Search Console baseline remain pending; [issue #23](https://github.com/MisterHutch/hutchgroupllc-v2/issues/23).
- **HG-WEB-216 Customer evidence:** Owner-approved founder portrait and customer metrics/permission remain pending; [issue #25](https://github.com/MisterHutch/hutchgroupllc-v2/issues/25).

Two offers align to **Start with the problem. Not the technology.** Do not imply specific Meta or ChatGPT capabilities are available to customers before verification.

## October 16, 2026 — revenue validation backlog

| ID | Scope | Acceptance | Status |
|---|---|---|---|
| HG-REV-301 | Measurement baseline | Dated three-month Search Console Web export and authenticated GA4/Vercel readback; controlled Review request, persistence, attribution, and inbox delivery | Pending owner-authorized data and live test |
| HG-REV-302 | Buyer discovery | Record qualified Twin Cities service-business conversations, recent missed-handoff examples, objections, existing tools, and authority to buy | Planned; no interview count claimed |
| HG-REV-303 | Paid Starter validation | Scope, quote, and deliver one Lead Flow Starter; capture customer acceptance, implementation hours, pass-through cost, and actual margin | Hypothesis; no paid win claimed |
| HG-REV-304 | Offer ladder | Test when buyers need the $3,500 proposed AI Demand Capture Pilot after the narrow Starter; validate vendor capabilities and human review per proposal | Planned; proposed price is not a realized rate |
| HG-REV-305 | Proof and distribution | Revise copy from observed objections; publish customer evidence only with measured outcomes and permission; preserve ad budget approval gate | Draft/review only |

These tasks supersede the stale “next priority order” above where that order refers to already released resources or calculator. The original dated release notes remain as an audit trail.

## December 24, 2026 — AI visibility backlog

Copy and checklists: [AI visibility kit](docs/campaigns/AI_VISIBILITY_KIT_2026-12.md).

| ID | Scope | Acceptance | Status |
|---|---|---|---|
| HG-AEO-401 | Google Business Profile | Owner access confirmed; name, location, service areas, description, and services correct on the public listing | In progress; verified with address hidden; service areas, description, and social profiles submitted for Google review; hours, services, and photos remain |
| HG-AEO-402 | Search Console and Bing | Sitemap submitted in both; new AI implementation page submitted for indexing; baseline exported | After the page is live; Search Console reported verified by owner in October |
| HG-AEO-403 | Directories | One local chamber listing and a LinkedIn company page live with matching details | Copy drafted; not submitted |
| HG-AEO-404 | Reviews and customer story | Genuine reviews on Google; one story published with written permission | Request copy drafted; needs real customers |
