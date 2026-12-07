# MyPocket9

A resident-run website for **DDA Karmayogi, Pocket 9, Narela**. Live at **https://mypocket9.web.app**.

Not affiliated with DDA or any RWA.

## What's here

| Path | What it is |
|---|---|
| `/` | Home page for the society |
| `/naming-poll/` | Society naming poll: suggest up to 2 names, upvote any names you like (one per name, not your own) |
| `/issues/` | Society issues: status per issue, residents tap "Me too", report up to 3 new issues |

## How it works

- Static pages on **Firebase Hosting**; data in **Cloud Firestore** (Delhi region).
- Sign-in with Google or a passwordless email link (Firebase Auth).
- All limits (one vote per name, 2 suggestions, 3 issue reports, organiser-only moderation) are enforced in
  [`firestore.rules`](firestore.rules), not just in the page.
- Voter emails and flat numbers are private: only the voter and organisers can read them.

Firestore layout:

| Collection | Who can read | Contents |
|---|---|---|
| `names/{id}` | everyone | suggestions; a resident's ids are `{uid}_1`, `{uid}_2` |
| `votes/{uid}` | everyone | `{picks: {nameId: 1}, times: {nameId: ms}}` |
| `issues/{id}` | everyone | resident-reported issues (`{uid}_1..3`) and organiser updates to the starting list |
| `issueVotes/{uid}` | everyone | `{picks: {issueId: ms}}` "Me too" marks |
| `users/{uid}` | owner + organisers | name, verified email, optional flat |
| `config/settings` | everyone | poll open/closed, co-organisers, hero photo |

## Develop

```bash
# rebuild CSS after changing classes in any HTML file
npx tailwindcss@3 -c tailwind.config.js -i tailwind.input.css -o public/app.css --minify

# preview locally
cd public && python3 -m http.server 8765

# deploy (needs `firebase login` with access to the mypocket9 project)
firebase deploy --only hosting,firestore:rules
```
