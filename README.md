# IFRS 18 Transition Guide

A small practice website that helps a finance team in Pakistan prepare for the move from
IAS 1 to IFRS 18 *Presentation and Disclosure in Financial Statements*.

**This is a practice site and not professional advice.**

## What is on the site

| Page | What it shows |
| --- | --- |
| Home | What IFRS 18 is, and four key facts: when it was issued, its effective date, what it replaces and how it is applied |
| What changes | The five main changes, each in two or three plain sentences |
| Your dates | Pick your financial year-end month to see your first IFRS 18 year and the comparative year to restate |
| Checklist | Eight transition tasks you can tick, with a count of tasks done |

Every page has the same menu at the top and the same note at the bottom.

## Where the facts come from

Facts come only from the IFRS Foundation's own pages. Each fact on the site shows its source,
with the page number where the source is a PDF.

| Source | Used for |
| --- | --- |
| [IFRS 18 standard page](https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/) | Issued April 2024; effective for annual periods beginning on or after 1 January 2027, with earlier application permitted |
| [Primary Financial Statements project page](https://www.ifrs.org/projects/completed-projects/2024/primary-financial-statements/) | Replaces IAS 1 |
| [IFRS 18 Project Summary, April 2024 (PDF)](https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/projectsummary-ifrs18-april2024.pdf) | What IFRS 18 is (page 2); the five changes (pages 4 to 14); IAS 1 requirements moved to IFRS 18, IAS 8 or IFRS 7 (page 14); retrospective application, restated comparatives and interim reports (page 15); the checklist tasks |

The list of sources is in `app/data/sources.ts`.

## Privacy

No database, no sign-in, no secret keys and no `.env` files. Nothing is sent anywhere.
Checklist ticks are saved only in your own browser on your own device (the browser's
"local storage"). Clearing your browser data removes them.

## How to run it on your computer

You need **Node.js** (version 20 or later). Get the "LTS" version from <https://nodejs.org>.

1. Open PowerShell in this folder: open the folder in File Explorer, click the address bar,
   type `powershell` and press Enter.
2. Install what the site needs (first time only, or after the packages change):

   ```powershell
   npm install
   ```

3. Start the site:

   ```powershell
   npm run dev
   ```

4. Open <http://localhost:3000> in your browser. Saved changes appear straight away.
   Press `Ctrl + C` in PowerShell to stop.

Before publishing a change, run these two checks. Both should finish without errors:

```powershell
npm run lint
```

```powershell
npm run build
```

`lint` looks for mistakes in the code. `build` makes the final version of the site.

Some Windows computers have a security setting that blocks the fast compiler Next.js uses.
On those computers `npm run dev` and `npm run build` notice this and switch to a slower
compiler by themselves (you will see a one-line message saying so). The site is the same.
This is set up in `scripts/next.mjs`.

## How to change the colours

All colours are in **one place**: the block at the top of `app/globals.css` that starts
with `:root {`. Each line is one colour with a plain name:

| Name | What it colours |
| --- | --- |
| `--brand` | Main colour: header, footer, headings, buttons |
| `--brand-hover` | Slightly darker main colour, shown when you point at a link or button |
| `--brand-soft` | Very pale main colour, behind cards and boxes |
| `--on-brand` | Text on top of the main colour (header and footer) |
| `--page` | Page background |
| `--text` | Normal text |
| `--text-soft` | Smaller, less important text, such as sources |
| `--line` | Borders around cards and boxes |
| `--focus` | Outline shown when moving around with the keyboard |

To change one, replace the hex code after the colon and save. For example, change
`--brand: #14532d;` to `--brand: #1e3a8a;` for dark blue. Nothing else in the site sets a
colour, so the whole site follows. Keep text and background colours far apart in lightness
so the site stays readable.

## Where things are

| File or folder | What it is |
| --- | --- |
| `app/globals.css` | All colours and styling |
| `app/layout.tsx` | The layout shared by every page, including the footer |
| `app/components/Header.tsx` | The top menu with the four links |
| `app/components/Source.tsx` | The small "Source:" line under each fact |
| `app/data/sources.ts` | The IFRS Foundation pages used as sources |
| `app/page.tsx` | Home page |
| `app/what-changes/page.tsx` | What changes page (the five changes are listed at the top) |
| `app/your-dates/` | Your dates page and its month picker |
| `app/lib/ifrs18Dates.ts` | How the first IFRS 18 year is worked out |
| `app/checklist/` | Checklist page (the eight tasks are listed in `Checklist.tsx`) |
| `next.config.ts` | Next.js settings, including the extra ones for GitHub Pages |
| `.github/workflows/github-pages.yml` | The steps GitHub follows to publish the site on GitHub Pages |
| `scripts/next.mjs` | Starts Next.js for `npm run dev`, `build` and `start`, switching to the slower compiler if Windows blocks the fast one |

## Publishing on GitHub Pages (free)

The site can be published straight from this GitHub repository. Its address will be
<https://saadaff-oss.github.io/IFRS-18-Transition-website/>.

1. On GitHub, open the repository and go to **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**. (Nothing else to fill in.)
3. Commit and push your changes with GitHub Desktop.
4. Open the repository's **Actions** tab and watch **Publish to GitHub Pages**. When it shows a
   green tick (a minute or two), the site is live at the address above.

From then on, every push to `main` republishes the site by itself. The steps GitHub follows are
in `.github/workflows/github-pages.yml`. If you rename the repository, also change
`repositoryName` in `next.config.ts`, or the site's links will break.

If step 4 shows a red cross because you pushed before doing steps 1 and 2, open the failed run
in the Actions tab and click **Re-run all jobs**.

## Publishing on Vercel (alternative)

1. Commit and push this folder with GitHub Desktop.
2. Sign in at <https://vercel.com>, choose **Add New → Project**, and import this repository.
3. Vercel recognises a Next.js site. Keep the default settings and click **Deploy**. No
   environment variables are needed.

Each time you push to GitHub, Vercel publishes the new version.

Built with [Next.js](https://nextjs.org) and TypeScript.
