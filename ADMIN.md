# Editing basitazeez.com

All the words, figures and statuses on the site live in the JSON files in `/content`. You edit them through Pages CMS, which saves each change as a commit to this repository. Vercel then rebuilds and publishes the site, usually within a couple of minutes. You never need to touch the code.

## Signing in

1. Go to https://app.pagescms.org and choose **Sign in with GitHub**.
2. The first time, install the Pages CMS GitHub App on the `basit-portfolio` repository when asked.
3. Open the repository and make sure the branch picker at the top shows **master**. Edits on any other branch do not go live.

The sidebar lists one entry per content file.

| Sidebar entry | File | What it holds |
| --- | --- | --- |
| Site, hero and bio | `content/site.json` | Name, hero, What I do, How I work, bio, contact details, search-engine title |
| Headline metrics | `content/metrics.json` | Home page figures, GSP figures, GSP outcomes |
| GSP modules | `content/gsp-modules.json` | Every GSP module, its status, and the home page schedule |
| GSP case study | `content/gsp-case-study.json` | The rest of the /gsp page: problem, my part, commission, portal, email, adoption, method |
| Projects | `content/projects.json` | Professional work and independent builds |
| Automation and AI | `content/ai-work.json` | Text blocks, the record flow and the "In delivery" cards |
| Writing | `content/writing.json` | Substack posts |
| Work with me | `content/work-with-me.json` | The options, closing panel and facts |

## Editing a section

1. Open the entry in the sidebar.
2. Change the fields. Lists can be expanded, reordered by dragging the handle, added to and deleted.
3. Select **Save**. That one save is one commit, and the deploy starts by itself.
4. Check progress on the Vercel dashboard, or reload the site after a few minutes.

Every section has a **Last updated** date and a **Show "last updated" on the site** switch. The date only appears on the site when the switch is on.

## Changing a status

1. Open **GSP modules**.
2. Expand the module, for example "Commission engine · Launching".
3. Pick the new value from **Status**. The list is fixed: Live, Launching, Rolling out, In delivery, In build, Specified, Planned.
4. Save.

That one change updates the module table on /gsp. If the module is a page section (commission engine, student portal or email automation), it also updates that section's stamp. The home page schedule shows **Home page line**, not the status, so change that line too if it mentions the status (for example "Launching" on the student portal row).

To show a module on the home page, switch on **Show on home page** and set **Home page position**, **Home page line** and, if you like, a shorter **Home page title**.

Project cards and Automation and AI cards use the same status list. A project can have more than one status ("Live · In build"). **Status label override** replaces the status with free text, such as "Internal".

## Adding a project

1. Open **Projects**.
2. Under **Professional work** or **Independent builds**, select **Add an entry**.
3. Fill in the title, organisation, status, description and stack. Choose **Portrait** for a phone screenshot, **Landscape** for a desktop one.
4. For **Image**, upload a screenshot (WebP or PNG, about 1600px wide). Uploads go to `public/drawing`.
5. Drag the card to where you want it, then save.

Cards in **Automation and AI** work the same way. A card without an image is shown without the screen frame.

## Rolling back a change

Every save is a normal Git commit, so any of these will undo it:

- **Quickest, to restore the site:** in Vercel, open the project, go to **Deployments**, find the last good deployment and choose **Promote to Production** (or **Instant Rollback**). The repository keeps the bad change until you also revert it below.
- **Undo the content:** on GitHub, open the repository's **Commits** list and find the "Content: update ... (via Pages CMS)" commit. Then either re-enter the old values in Pages CMS and save, or revert the commit from your machine with `git revert <commit>` and `git push`. The revert redeploys the site.

If a save ever breaks the build, Vercel keeps the previous version live and the failed deployment shows the error. Fix the field in Pages CMS and save again.

## Good to know

- The CV PDF is not managed through the CMS. Replace `public/Basit_Azeez_CV.pdf` directly if it ever changes.
- Keep to British English and avoid em and en dashes. Use a colon, comma or full stop instead.
- In **GSP modules**, do not change the IDs `commission-engine`, `student-portal` or `email-automation`. The /gsp page sections read their status through those IDs.
- To add a status to the dropdown, change both `.pages.yml` (the `status` and `statuses` components) and `STATUSES` in `lib/content.ts`.
