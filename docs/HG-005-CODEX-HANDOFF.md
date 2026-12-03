# HG-005 Turnstile replay guard: Codex handoff

Written by Claude on 2026-12-03. Codex owns the release. The runbook is
`docs/HG-005-REPLAY-RELEASE.md`; this file adds current state, gates, and
acceptance criteria.

## Verified state on 2026-12-03 (local and GitHub level)

- **Repo:** `MisterHutch/hutchgroupllc-v2`. **Worktree:** `~/Work/hutchgroup-hg005-replay`.
- **Branch:** `fix/hg005-turnstile-replay` @ `a35b164`, pushed. **No PR yet.**
- **Drift:** 1 commit behind `origin/main` (`d437e22`, GTM #38). `git merge-tree` reports a clean merge.
- **Tests:** `npm test` passes 53/53 locally.
- **Claude review of the diff, no findings:**
  - The handler hashes the token with SHA-256 and inserts the digest into
    `public.turnstile_token_claims` after Siteverify and before any lead write or email.
  - On a duplicate, PostgREST returns code `23505` in its error body.
    `supabaseRequest` sets that body as `error.details`, so the handler returns 403.
  - Any other claim failure returns 503.
  - On failure the form resets the widget (`assets/review.js:143`), so a real user's retry gets a fresh token.
- **NOT COLLECTED:**
  - whether `turnstile_token_claims` already exists in production
  - the current production deployment ID
  - whether the 2 synthetic reviews from 2026-11-02 are still there

## Scope

This is Supabase and Vercel work. Nothing changes in Cloudflare. DNS is on
Vercel, mail is on HEY, and Cloudflare provides only the Turnstile widget and
Siteverify.

## Steps and STOP gates

1. **Sync and PR.** Merge or rebase `origin/main` into the branch, run
   `npm test` and `npm run check:seo`, push, and open a PR. Let CI and review
   finish. **Do not merge yet.**
2. **Schema (production DB). STOP: get Hutch's explicit go.**
   - Confirm the production Supabase project ref is `qajoriwhhlefnmavebia`.
   - Apply `docs/HG-005-REPLAY-GUARD.sql`.
   - Run the 3 read-only checks at the bottom of that file and report the results:
     the table exists, RLS is on, and only `service_role` has grants.
3. **Merge and deploy to production. STOP: get Hutch's explicit go, and only after step 2 is verified.**
   - Deploying without the table makes every submission return 503. Never reverse this order.
   - Record the deployment ID and its READY state.
4. **Live verification.** Each check is a separate piece of evidence:
   - The widget renders on `/opportunity-review/`.
   - A missing token returns 400 and an invalid token returns 403, neither with a DB write.
   - **STOP: Hutch approves the label and the timing** before one labeled real submission:
     - it returns 201, with exactly 1 review row and the expected notifications
     - then replay the same token: it returns 403, with no second row and no second email
   - Record the request times, review ID and notification IDs. **Never record the token or any secret.**
5. **Synthetic cleanup. STOP: separate approval.**
   - Read the exact-match count and the row links first.
   - Run `docs/HG-005-SYNTHETIC-CLEANUP.sql` only if the count is exactly 2.
   - Afterwards, verify the label has 0 remaining rows.
   - Keep the shared hutch@ lead.
   - Also remove the labeled test row from step 4, or explicitly decide to keep it, and record which.
6. **Close out.** Only with production evidence in hand:
   - Update the Hutchgroup and AnalystOS backlogs.
   - Mark HG-005 done.
   - Write the outcome to Honcho.

## Acceptance criteria

- The PR is merged with CI green. The production deployment is READY on the merged commit.
- Production has the claim table, with RLS on and grants limited to `service_role`.
- A replayed token is rejected with 403, with no second row and no second notification.
  This is verified live, not just by local tests.
- After cleanup, the synthetic label count is 0.
- The report states the level reached for each item: local / CI / deployed / live.

## Optional follow-up (not part of this release)

Prune `turnstile_token_claims` rows older than 1 day with a scheduled job.
The table holds only digests and timestamps.
