# Editing basitazeez.com

All the words, figures, photographs and statuses on the site live in the JSON files in `/content`. You edit them through Pages CMS, which saves each change as a commit to this repository. Vercel then rebuilds and publishes the site, usually within a couple of minutes. You never need to touch the code.

## Signing in

1. Go to https://app.pagescms.org and choose **Sign in with GitHub**.
2. Open the `basit-portfolio` repository and make sure the branch picker at the top shows **master**. Edits on any other branch do not go live.

The sidebar lists one entry per content file.

| Sidebar entry | File | What it holds |
| --- | --- | --- |
| Site and contact | `content/site.json` | Name, search-engine title, email, booking link, LinkedIn, button labels, footer colophon |
| Home page | `content/home.json` | 00 Introduction, At a glance panel, 01 Evidence, 02 Practice, 03 What I lead (functions table), 04 About, 06 Contact |
| Notes (writing) | `content/notes.json` | 05 Notes: intro and posts |
| Case studies | `content/case-studies.json` | GSP-01, OPS-02, AI-03 |
| Photographs | `content/photos.json` | Every photograph, with alt text, figure number and caption |
| GSP figures | `content/metrics.json` | The figures on /gsp |
| GSP modules | `content/gsp-modules.json` | Every GSP module and its status |
| GSP case study page | `content/gsp-case-study.json` | Everything else on /gsp |
| Not shown on the site | `projects.json`, `ai-work.json`, `archive.json` | Content from the previous design, kept so it can come back |

## Editing a section

1. Open the entry in the sidebar.
2. Change the fields. Lists can be expanded, reordered by dragging the handle, added to and deleted.
3. Select **Save**. That one save is one commit, and the deploy starts by itself.
4. Check progress on the Vercel dashboard, or reload the site after a few minutes.

Every section has a **Section label**, which is the mono label in the left margin. The number ("00", "01" and so on) is added automatically from the section's position.

Every section also has a **Last updated** date and a **Show "last updated" on the site** switch. The date only appears when the switch is on.

## The new fields

- **At a glance rows** (Home page, At a glance panel). One row per line: a label such as "Right to work" and its value. The **Next step row** picks its buttons from a fixed list.
- **Buttons.** Wherever a section has buttons, you choose from Download CV, Book 30 minutes, Read the GSP case study, Write to me and LinkedIn. Their wording lives under Site and contact, **Button labels**. Their targets come from the contact details there: CV file, booking link, email and LinkedIn URL.
- **Evidence ledger** (Home page, 01 Evidence). Each row has a label ("Leads"), the large value ("around 50,000") and a detail line ("a month, attributed by source"). The two dimension line fields are the mono labels at each end of the line above the ledger.
- **Practice rows** (Home page, 02 Practice). A title and a description each.
- **Functions table** (Home page, 03 What I lead). A reference (F-01), the function and the evidence. The column headings are editable too.
- **Case studies.** Each one follows the same shape: problem, approach (one entry per paragraph), outcome (one entry shows as a sentence, several as a list), my part and status. Switch on **Featured** for the large block with a photograph; the others appear after the functions table. **Status stamp** adds a small status label next to the reference.
- **Notes.** Each post has a title, a date and a link. A post without a link shows its title without a link. The words in **Linked words in the intro** become a link to the profile.

## Photographs

Open **Photographs**. Each photograph has:

- **Image.** Upload a replacement here, for example a sharper original. Uploads go to `public/photos`.
- **Alt text.** What the photograph shows, for people using screen readers. Keep it to one plain sentence.
- **Figure number**, for example 01. Leave it empty for no number, as on the portrait.
- **Caption.** Shown in capitals as "FIG. 01 · CAPTION".

Do not change a photograph's ID. The pages place each one by its ID: `portrait`, `stpauls` (the full-width image), `london` (GSP-01), `dessau-theatre` and `dessau-church` (the pair), `bognor` (About) and `wembley` (/gsp).

## Changing a status

1. Open **GSP modules**.
2. Expand the module, for example "Commission engine · Launching".
3. Pick the new value from **Status**. The list is fixed: Live, Launching, Rolling out, In delivery, In build, Specified, Planned.
4. Save.

That one change updates the module schedule on /gsp. For the commission engine, student portal and email automation, it also updates that section's stamp.

The **Status** text in each case study is written copy and does not update itself. If a module's status changes, update the GSP-01 status sentence under **Case studies** as well.

## Adding a case study, function or note

- **Case study:** open **Case studies**, select **Add an entry** under Case studies, and fill in the reference, title and sections. Drag it into place.
- **Function:** open **Home page**, then **03 What I lead**, then **Functions**, and add an entry with its reference, for example F-07.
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
- In **GSP modules**, do not change the IDs `commission-engine`, `student-portal` or `email-automation`. The /gsp sections read their status through those IDs.
- To add a status to the dropdown, change both `.pages.yml` (the `status` and `statuses` components) and `STATUSES` in `lib/content.ts`.
