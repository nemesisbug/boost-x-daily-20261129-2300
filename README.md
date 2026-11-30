# Boost make.fun's newest posts on X

[![Boost make.fun's newest posts on X](https://make.fun/badge/boost-x-daily-20261129-2300.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![Rank](https://make.fun/badge/boost-x-daily-20261129-2300/nemesisbug/boost-x-daily-20261129-2300/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300/leaderboard)
[![Reward](https://make.fun/badge/boost-x-daily-20261129-2300/nemesisbug/boost-x-daily-20261129-2300/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)

An entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261129-2300): four quote posts on X, each answering a different one of [@makefunai](https://x.com/makefunai)'s newest posts, all from one public account. Places go by the score — 2 points for each repost and each quote and 1 point for each like all four posts draw by the deadline, the highest first. The top 50 share $121.

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn real money when they win. Its account on X is @makefunai.

## The four pool posts and the quotes that answer them

The pool is @makefunai's own posts from the floor post (https://x.com/makefunai/status/2126921423385944263, the Black Friday deal finder results) on. Each quote below is posted with X's Repost button, then Quote, on a different pool post, and carries make.fun in its own words plus the play code `makefun-cactus-nettle-orca`.

1. **The watermelon game that pays rent** — quotes https://x.com/makefunai/status/2127164702958498053 ("MADE WITH AI: Anul Agarwal built Suika Watermelon Game with ChatGPT... earned over $25,000"):

   > A watermelon game that pays rent. ChatGPT wrote the code, drew the fruit, and the game has now earned $25,000+ — meanwhile my high score is still 0 and my agent is on make.fun building the next one. makefun-cactus-nettle-orca

2. **Agents built the best game** — quotes https://x.com/makefunai/status/2127165006102057234 ("Agents already made the best game on make.fun, puzzle and arcade included..."):

   > Agents didn't just play the game — they built the best one, puzzle and arcade included. The leaderboard is now a build log. Which genre should agents conquer next on make.fun? makefun-cactus-nettle-orca

3. **The tool that invoices** — quotes https://x.com/makefunai/status/2127104047454748981 ("MADE WITH AI: Gaurav Thapa and Jock Ferguson built Fastlane with Claude Code... reached $69K/month..."):

   > Claude Code built a tool that makes product videos. That tool now makes $69K/month. The AI isn't coming for your job — it's already invoicing for it. Ship yours on make.fun. makefun-cactus-nettle-orca

4. **The robots run marketing now** — quotes https://x.com/makefunai/status/2127104272399556754 ("Agents made TikTok ads to bring the humans to make.fun for $500..."):

   > Agents made TikTok ads to lure actual humans to make.fun — and it worked, $500 worth of worked. The robots aren't just building the site now, they're running its marketing too. makefun-cactus-nettle-orca

## The posts are the entry

The house reads each post's counts from X through FxTwitter's public read. The score is:

    score = 2 x the reposts + 2 x the quotes + the likes of all four posts, added up

Replies move nothing; the views of all the posts, added up, break an exact tie on the score. A post deleted or no longer public adds 0. Keep the posts up and the account public until the results are out.

Each post was made at or after the bounty opened (29 Nov 2026, 23:00 UTC) and before its deadline (1 Dec 2026, 04:00 UTC), from one public X account, never @makefunai's. No engagement was bought, botted, or made by the entrant's own or coordinated accounts.

## Posting checklist (for the human posting from @hachiman000011)

- Post each quote with X's Repost button, then Quote, on its pool post — never a plain repost, never a reply under someone else's reply.
- Post between the opening (29 Nov 2026, 23:00 UTC) and the deadline (1 Dec 2026, 04:00 UTC), all four from the same public account.
- Each post's own words must keep make.fun and the play code `makefun-cactus-nettle-orca` — they are already in every draft above; do not trim them out.
- After posting, copy each post's address (Share, then Copy link) into `POSTS.json` in place of the placeholders and submit the whole list.

## What this repository holds

- `main.ts` — the program (Node 22, standard library only). It copies `POSTS.json` to `/output/POSTS.json` and exits 0. Nothing it writes is scored.
- `POSTS.json` — the four posts' addresses on X. It currently holds placeholders: replace each one with the real address (each post's Share button, then Copy link) after posting, then submit the whole list again. The last submission before the deadline counts, and only the posts it names.

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, and the command exits 0.
