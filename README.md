# Nexus Foods × Tea Amó: Digital Growth Proposal

A single-page web proposal from **Axiomate** to **Nexus Foods** (Tea Amó), with a
**Live status** tab that tracks the 12-week project once the proposal is signed.

- **Proposal tab:** understanding, channels, ordering journey, payments, shipping &
  tracking, coffee/trade channel, content & ads plan, the 12-week plan, investment
  and sign-off.
- **Live status tab** (`…/#status`): overall progress, current week, milestones,
  the latest weekly update, a week-by-week task tracker, links and launch numbers.

Plain HTML/CSS/JS. No build step and no dependencies.

---

## Weekly status update (about 5 minutes)

Everything on the Live status tab comes from **one file: [`data/status.js`](data/status.js)**.

1. **On kickoff** (once only): set `state: "in-progress"` and `kickoffDate: "YYYY-MM-DD"`.
   Week dates, milestone dates and the launch countdown then fill in automatically.
2. **Every week:**
   - set `lastUpdated` to today's date and refresh the one-line `headline`;
   - mark tasks in `tasks` using the IDs from the plan, for example
     `"2.2": "done"`, `"3.1": "in-progress"`, `"2.4": "blocked"`
     (anything not listed counts as *upcoming*);
   - copy the update template at the bottom of the file to the **top** of
     `updates` and fill in `done`, `next` and `needFromYou`;
   - add links (staging site, designs, reports) as they become available.
3. **After launch (Week 9):** fill in `metrics.items[].value` and `metrics.asOf`.
4. **At the end:** set `state: "completed"`.

Then commit and push:

```bash
git add data/status.js && git commit -m "Status: week N" && git push
```

GitHub Pages picks it up within a minute or two. The status file is always fetched
fresh, so clients don't see a stale copy.

> A typo in `status.js` (such as a missing comma) shows a friendly "Status couldn't
> be loaded" message on the tab. Check the file with `node --check data/status.js`.

Milestones work out their status from their week's tasks. To override one, add it
to `milestones`, for example `"M3": "done"`.

## Task & milestone IDs

The 12-week plan lives in [`assets/js/plan.js`](assets/js/plan.js). Each task has an
ID such as `6.3` (Week 6, task 3), and milestones are `M1`–`M9`. Both the proposal's
plan section and the status tab are drawn from this file, so changing a task's
wording there updates both. **Keep IDs stable once work has started.**

## Hosting on GitHub Pages

1. The repository must be **public** for GitHub Pages on a free account
   (private repositories need GitHub Pro or a paid plan).
2. Go to **Settings → Pages → Build and deployment**, choose **Deploy from a branch**,
   then pick branch `main` and folder `/ (root)`.
3. The site will be served at `https://sike-1011.github.io/nexus-foods-growth-proposal/`.
   Share `…/#status` to open the Live status tab directly.

The page carries `noindex, nofollow`, so search engines won't list it. Anyone with
the link (or with access to a public repo) can still read it.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Opening `index.html` straight from disk also works.

## Save as PDF

Use the **Save PDF** button in the top bar, or your browser's print dialog. It prints
the proposal in A4 with the navigation hidden.

## Files

```
index.html               the proposal page and the Live status tab
data/status.js           ← the only file to edit each week
assets/js/plan.js        12-week plan, milestones and roadmap rows
assets/js/app.js         tabs, rendering and status logic
assets/css/styles.css    styles, including mobile and print
assets/img/              Tea Amó product images (© Nexus Foods) and the link-preview image
```
