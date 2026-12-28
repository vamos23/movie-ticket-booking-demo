# Movie ticket demo: CI and CD with GitHub Actions

A small web page that shows CI and CD. When you change the code, GitHub tests it.
If the tests pass, the live page is updated. If they fail, the live page stays as it was.

## Set it up once

1. On GitHub, create a **public** repository named `movie-ticket-demo`, with a README.
2. Open **Settings**, then **Pages**. Under **Source**, choose **GitHub Actions**.
3. Go back to **Code**. Click **Add file**, then **Upload files**. Drag in the `site` and
   `tests` folders, then commit.
4. Click **Add file**, then **Create new file**. Name it `.github/workflows/pipeline.yml`,
   paste in the contents of `pipeline.yml` from this project, then commit.
5. Open the **Actions** tab. When both jobs are green, click the run. The page's address is
   shown on the **CD - deploy** job.

## Change 1: a good change goes live

In `site/settings.js`, change these lines and commit:

    heading: 'Book your movie night',
    colour: '#1f4e9c',
    version: 'Version 2',

Both jobs turn green. Refresh the live page: it has a new heading and colour.

## Change 2: a bad change is stopped

Change these lines and commit:

    version: 'Version 3',
    maxTickets: 60

**CI - test** turns red and **CD - deploy** is skipped. Refresh the live page: it still says
Version 2, and it still refuses a seventh ticket.

## Change 3: fix it

Set `maxTickets` back to `6` and commit. Both jobs turn green and Version 3 goes live.

## The files

| File | What it does |
| --- | --- |
| `site/settings.js` | The values you change in the demo |
| `site/rules.js` | The booking rule |
| `site/index.html`, `style.css`, `app.js` | The web page |
| `tests/booking.test.js` | The tests that check the rule |
| `pipeline.yml` | The instructions for GitHub Actions; on GitHub it goes in `.github/workflows` |

If the live page looks old, hold Shift and refresh, or wait a minute.
