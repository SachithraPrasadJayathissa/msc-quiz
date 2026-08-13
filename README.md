# MSc DS&AI Selection Test — Practice Platform

A self-contained quiz site with **3 papers of 40 questions each**: answer questions, watch your marks update live, sit a timed 60-minute mock per paper, and edit the question bank straight from GitHub.

## Deploy to GitHub Pages (5 minutes)

1. Go to https://github.com/new and create a repository (e.g. `msc-quiz`). Set it to **Public**.
2. On the empty repo page, click **uploading an existing file** and upload all three files: `index.html`, `questions.js`, `README.md`. Commit.
3. In the repo: **Settings → Pages → Source: Deploy from a branch → Branch: main / (root) → Save**.
4. Wait ~1 minute. Your site is live at:
   `https://<your-username>.github.io/msc-quiz/`
5. **Last step:** open `index.html` in the repo, click the pencil (edit), find the line near the top of the `<script>`:
   ```js
   const REPO = "";
   ```
   and set it to your repo URL:
   ```js
   const REPO = "https://github.com/<your-username>/msc-quiz";
   ```
   Commit. This makes the **Edit questions** and **Request a question change** buttons work.

## Changing questions

- **Direct edit:** click **Edit questions** on the site (or open `questions.js` on GitHub → pencil icon). Add/edit/remove entries following the format comments at the top of the file. Commit — the live site updates automatically in about a minute.
- **Request a change:** click **Request a question change** on the site — it opens a pre-filled GitHub issue where you describe what you want changed. (You can also paste new questions from ChatGPT/Claude into `questions.js` — just keep the same format.)

## Question format

`questions.js` contains `PAPERS`, an array of papers, each with a name and a `questions` list:

```js
const PAPERS = [
  { name: "Paper 1", questions: [ /* 40 questions */ ] },
  { name: "Paper 2", questions: [ /* ... */ ] },
];

// Multiple choice
{ topic: "DSA", type: "mcq",
  q: "Question text",
  options: ["A", "B", "C", "D"],
  answer: 1,                     // index of the correct option (0-based)
  explain: "Why B is correct" },

// Typed answer
{ topic: "Statistics", type: "text",
  q: "Question text",
  accepted: ["42", "forty two"], // any case-insensitive match counts
  explain: "Working shown here" }
```

You can add a fourth paper by appending another `{ name, questions }` object — the site picks it up automatically.

## Modes

- **Practice mode** — instant marking and explanations, live score and per-topic bars.
- **Exam mode** — 60-minute countdown, no feedback until you submit (like the real selection test). Best exam score is remembered in your browser.
