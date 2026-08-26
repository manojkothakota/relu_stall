# RELU Club — DSA Stall (Fully Static Version)

No Firebase, no database, no build step. Everything is plain HTML/CSS/JS.
Question sets, options, correct answers, and each set's password are all
written directly in `js/quizData.js` — you edit that one file, nothing else,
to add or change content.

## Pages
- `index.html` — landing page
- `team.html` — a team enters their name + their set's password, answers the questions, and submits for a score
- `auction.html` — the auction round calculator (pool math + winner payout)
- `leaderboard.html` — live standings

## How scoring works
- Each correct answer = 10 points (`POINTS_PER_CORRECT` in `js/quizData.js`).
- A 3-question set is worth up to 30, a 4-question set up to 40.
- On submit, the score is added to the leaderboard under the team name they typed in.

## How the auction calculator works
Example: 2 teams each bring 20 points → combined pool = 40 points. You set
the wager percentage (say 80%) and mark which team won. The **winner**
takes `pool × percentage` — here, 32 points. The **remaining pool**
(`pool − winner's amount` — here, 8 points) is split evenly across the
**losing team(s)** rather than disappearing, so with one loser they get
the full 8 points. With more than one losing team, that remainder splits
evenly between them. Clicking "Add Results to Leaderboard" adds every
team's earned amount (winner and losers) to their leaderboard score.

## Duplicate team names
Both the quiz page and the auction calculator guard against name clashes:
- **Quiz page**: if you type a team name that already exists on the
  leaderboard, it asks "is this your team continuing, or someone else?" —
  if you say it's someone else, it blocks you until you pick a different name.
- **Auction calculator**: won't let you calculate a round if two of the
  entered team names are the same.

This keeps the leaderboard from accidentally merging two different real
teams that happened to type the same name.

## Exporting results to Excel
On `leaderboard.html`, click **"Export to Excel"** — it downloads a real
`.xlsx` file with three sheets:
- **Leaderboard** — current total score per team
- **Quiz Results** — one row per individual quiz submission (team, set #, correct count, points, time)
- **Auction Results** — one row per team per auction round (team, points brought in, pool, wager %, won/lost, points earned, time)

This file is a genuine download to the organizer's computer, so unlike
localStorage it survives even if someone clears their browser — keep it
as your permanent record of the event.

## Important: how the leaderboard is stored day-to-day
This version has **no server or database** — the leaderboard and history
logs live in **this browser's local storage**. That means:
- ✅ If you run the whole event from **one laptop/tablet at your stall**
  (every team comes up and plays on that same device), the leaderboard is
  shared correctly for everyone, and this is the simplest, most reliable setup.
- ✅ **Redeploying to Vercel does not clear anyone's localStorage** — it's
  tied to the browser/device, not to your deployed code, so scores carry
  over across redeployments as long as people keep using the same device.
- ⚠️ If different teams open the site on their **own separate phones**,
  each phone will have its own independent leaderboard — they won't see
  each other's scores, because there's no shared backend.
- 🔒 For a copy that survives even a cleared browser, use the Excel
  export above right after (or during) the event.

If you need scores visible across many separate phones/devices at once in
real time, that requires a shared backend (like the earlier Firebase
version) — a fully static site fundamentally can't sync data between
separate devices on its own. Let me know if you want to go back to that version.

## Adding or editing question sets
Open `js/quizData.js`. Copy one of the existing set blocks (from `{` to
the matching `},`), paste it above the closing `];`, and edit:
- `id` — just a label for your own reference
- `password` — what you'll tell the team to unlock this set (keep every
  set's password unique)
- `questions` — each needs a `text`, 4 `options`, and `correct` (the index
  0–3 of the right option)

You can have up to 50 sets this way — just keep adding blocks.

## Running it locally
```
npx serve .
```
Open the printed `localhost` link. Try `team.html` with password `relu-101`
(Set 1 in the sample data), submit, then check `leaderboard.html`.

## Deploying to Vercel
```
npm i -g vercel
cd relu-static
vercel --prod
```
No build command needed — it's a static site. You'll get a live
`https://your-project.vercel.app` link to share.

## Resetting the leaderboard
On `leaderboard.html`, click "Reset Leaderboard" — it asks for the admin
password (`Manoj@2009`, set in `js/leaderboard.js`) before clearing it.
