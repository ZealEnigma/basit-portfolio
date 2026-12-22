# Editing basitazeez.com

All the words, figures, the portrait and statuses on the site live in the JSON files in `/content`. You edit them through Pages CMS, which saves each change as a commit to this repository. Vercel then rebuilds and publishes the site, usually within a couple of minutes. You never need to touch the code.

## Signing in

1. Go to https://app.pagescms.org and choose **Sign in with GitHub**.
2. Open the `basit-portfolio` repository and make sure the branch picker at the top shows **master**. Edits on any other branch do not go live.

The sidebar lists one entry per content file.

| Sidebar entry | File | What it holds |
| --- | --- | --- |
| Site, navigation and footer | `content/site.json` | Name, search-engine title, email, booking link, LinkedIn, button and link labels, header navigation, footer line |
| Home page | `content/home.json` | Hero (with the portrait and facts), evidence band, What I lead tiles, Practice, About, Start a conversation |
| Notes (writing) | `content/notes.json` | The notes list beside Start a conversation |
| Case studies | `content/case-studies.json` | The GSP-01 indigo block with its schedule of modules, and the OPS-02 and AI-03 cards |
| GSP figures | `content/metrics.json` | The figures on /gsp |
| GSP modules | `content/gsp-modules.json` | Every GSP module and its status |
| GSP case study page | `content/gsp-case-study.json` | Everything else on /gsp |
| Not shown on the site | `photos.json`, `projects.json`, `ai-work.json`, `archive.json` | Photographs and content from earlier designs, kept so they can come back |

## Editing a section

1. Open the entry in the sidebar.
2. Change the fields. Lists can be expanded, reordered by dragging the handle, added to and deleted.
3. Select **Save**. That one save is one commit, and the deploy starts by itself.
4. Check progress on the Vercel dashboard, or reload the site after a few minutes.

Small labels, the navigation and the footer show in capitals on the site; type them in normal case in the CMS.

Every section has a **Last updated** date and a **Show "last updated" on the site** switch. The date only appears when the switch is on.

## The home page fields

- **Hero.** The eyebrow line, the headline, and **Headline end**, which shows in laterite italic ("people use them."). Then the intro and the **Buttons**: the first is the filled button, the second the outlined one, the third a plain link. **Facts beside the portrait** are the label and value pairs under the photograph (Level, Based, Right to work, Roles, Sectors).
- **Buttons and links.** You pick each one from Download CV, Book 30 minutes, Read the GSP case study, Write to me and LinkedIn. Their wording is under Site, navigation and footer, **Button and link labels**; their targets are the CV file, booking link, email and LinkedIn URL there.
- **Evidence band.** The two years with their lines, and **Box on the dimension line** ("Study Now · 7.5x enrolments").
- **What I lead tiles.** Each tile has a reference and title (shown together in capitals), a big figure and two lines. The big figure is built from four fields: **before the number** (for example "1 → "), **number** (counts up when the tile appears, shown with thousands commas), **after the number** (for example "+" or "/16") and **unit** (the smaller words, for example "countries").
- **Practice.** The heading, the intro and three columns, numbered 01 to 03 automatically.
- **About.** The label above the quote, the quote, the bio, the **Career index** (place and years) and the credentials.
- **Start a conversation.** Each route has a title, a subline and the link on the right, picked from the button list. The footnote sits underneath.
- **Case studies.** The featured one is the indigo GSP-01 block: label, title, summary, link and the **Schedule of modules** (a module and a status per row). The schedule is written for the home page and does not update from **GSP modules**, so change both when a status moves. The other case studies are the cards: summary, the outcome line under the rule and a status. A card shows "Read the case study" only when it has a link.
- **Notes.** Each post has a title, a date and a link. A post without a link shows its title without a link.

## The portrait

Open **Home page**, then **Hero**, then **Portrait**. Upload a replacement under **Image** (uploads go to `public/photos`) and keep the **Alt text** to one plain sentence. The site crops it to 5:4, centred slightly above the middle.

The other photographs are kept under **Not shown on the site**, then **Photographs**, with their alt text and captions, but the current design does not show them.

## Changing a status

1. Open **GSP modules**.
2. Expand the module, for example "Commission engine · Launching".
3. Pick the new value from **Status**. The list is fixed: Live, Launching, Rolling out, In delivery, In build, Specified, Planned.
4. Save.

That one change updates the module schedule on /gsp. For the commission engine, student portal and email automation, it also updates that section's stamp.

The home page schedule in the GSP-01 block groups modules differently, so it has its own statuses under **Case studies**. Update it as well when a status changes.

## Adding a case study, function or note

- **Case study card:** open **Case studies**, select **Add an entry**, and fill in the reference, title, summary, outcome and status. Drag it into place. Cards sit two to a row.
- **Function tile:** open **Home page**, then **What I lead**, then **Function tiles**, and add an entry with its reference, for example F-07. Tiles sit three to a row.
- **Note:** open **Notes (writing)**, add a post with its title, date and link, and drag it to the top.

## Rolling back a change

Every save is a normal Git commit, so any of these will undo it:

- **Quickest, to restore the site:** in Vercel, open the project, go to **Deployments**, find the last good deployment and choose **Promote to Production** (or **Instant Rollback**). The repository keeps the bad change until you also revert it below.
- **Undo the content:** on GitHub, open the repository's **Commits** list and find the "Content: update ... (via Pages CMS)" commit. Then either re-enter the old values in Pages CMS and save, or revert the commit from your machine with `git revert <commit>` and `git push`. The revert redeploys the site.

If a save ever breaks the build, Vercel keeps the previous version live and the failed deployment shows the error. Fix the field in Pages CMS and save again.

## Good to know

- The CV PDF is not managed through the CMS. Replace `public/Basit_Azeez_CV.pdf` directly if it ever changes.
- Keep to British English and avoid em and en dashes. Use a colon, comma or full stop instead.
- Salary is never stated on the site.
- The site uses Vercel Analytics, which counts visits without cookies. Do not add anything that sets tracking cookies; the footer says there are none.
- In **GSP modules**, do not change the IDs `commission-engine`, `student-portal` or `email-automation`. The /gsp sections read their status through those IDs.
- To add a status to the dropdown, change both `.pages.yml` (the `status` and `statuses` components) and `STATUSES` in `lib/content.ts`.
