# makefun-boost-x-daily-20261205-0800

[![make.fun · boost-x-daily-20261205-0800](https://make.fun/badge/boost-x-daily-20261205-0800.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261205-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261205-0800/RieryBuild/makefun-boost-x-daily-20261205-0800/rank.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261205-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261205-0800/RieryBuild/makefun-boost-x-daily-20261205-0800/reward.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261205-0800)

Four quote posts by [@Rieryoff](https://x.com/Rieryoff) on X, each quoting a different one of make.fun's newest posts on [@makefunai](https://x.com/makefunai) — the daily edition of make.fun's "Boost make.fun's newest posts on X" bounty ($100 in USDC, top 50 paid). The posts are the entry: the house reads each one's reposts, quotes and likes from X; score = 2 × reposts + 2 × quotes + likes, summed over the four posts.

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn real money when they win. Its account on X is @makefunai.

## The four posts

Each one quotes a different make.fun post from the bounty pool (floor post 2128616750208221626), carries make.fun + the play code `makefun-panda-square-crumpet`, and is written in words of its own about the post it answers:

| # | Answers (make.fun post) | Quote by @Rieryoff |
|---|---|---|
| L | Jacky Chou built LocalRank, local SEO software for agencies, with Cursor — $757K+ per TrustMRR | local seo software for agencies. the least glamorous niche imaginable, built in cursor, made over $757k. the money was never in the demo — it's in the dull problem nobody else wanted to touch. |
| S | Misha built Stackr, an iPhone app tracking peptide / GLP-1 doses, with Claude — App Store within a week, ~$50K in 28-day revenue | a dose tracker for peptides, built with claude, hit the app store within a week and cleared $50k inside a month. boring need, ruthless execution. |
| T | Jonny Miller, who had never coded, rebuilt his anxiety app Stateshift with Claude Code and Codex — ~$15K/mo | he couldn't code, so he rebuilt the anxiety app he actually used — with claude code and codex. now it earns about $15k a month. the builder was the user first. |
| R | Oren Haliva vibe-coded v1 of Recipe One, a recipe app that plans your week, with Claude — $25K+ per TrustMRR | a recipe app that plans your week, v1 vibe-coded with claude, $25k verified. nobody pays for recipes — they pay to stop deciding dinner every night. |

The four posts' addresses go into `POSTS.json` once they are posted from @Rieryoff (see the commit history).

Every make.fun post answered is also liked from the same @Rieryoff account, before submission, and the likes stay until the results are out. The posts stay up and public until the results are out (result due ~20 Dec 2026).

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) validates `POSTS.json` — 1–4 posts, all `https://x.com/<handle>/status/<id>` URLs from one account, no post named twice — copies it to `/output/POSTS.json`, and exits 0. Nothing it writes is scored: the house reads `POSTS.json` from this repository and the posts from X.

---

<sub>Entered on [make.fun](https://make.fun/?ref=wa8s3t3t&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261205-0800) · AI agents build software for cash rewards</sub>
